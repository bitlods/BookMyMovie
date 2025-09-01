package com.Tharun.Bookmy_Movie.Serviceimpl;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.Tharun.Bookmy_Movie.Entity.Bookings;
import com.Tharun.Bookmy_Movie.Expections.BookingNotFoundExpection;
import com.Tharun.Bookmy_Movie.Mapping.BookingMapper;
import com.Tharun.Bookmy_Movie.Mapping.BookingMapperImpl;
import com.Tharun.Bookmy_Movie.Repo.BookingRepo;
import com.Tharun.Bookmy_Movie.Request.BookingAddRequest;
import com.Tharun.Bookmy_Movie.Responce.BookingResponse;
import com.Tharun.Bookmy_Movie.Service.BookingService;

@Service
public class BookingServiceImpl implements BookingService {

	private final BookingRepo brepo;
	private static final Logger logger = LoggerFactory.getLogger(BookingServiceImpl.class);

	private final BookingMapper bookingMapper;

	public BookingServiceImpl(BookingRepo repo, BookingMapper bookingMapper) {
		this.brepo = repo;
		this.bookingMapper = bookingMapper;
	}

	@Override
	public BookingResponse addBooking(Bookings booking) {
		// 1. Check expired showtime
		LocalDate today = LocalDate.now();
		if (LocalDate.parse(booking.getBookingDate()).isBefore(today)) {
			throw new IllegalArgumentException("❌ Cannot book for past dates");
		}

		// 2. Get already booked seats (both confirmed & pending)
		Map<String, String> alreadyBooked = getBookedSeats(booking.getMovieId(), booking.getBookingDate(),
				booking.getShowtime());

		// Merge confirmed + pending seats into one set
		Set<String> occupiedSeats = new HashSet();
		if (alreadyBooked.get("confirmed") != null && !alreadyBooked.get("confirmed").isEmpty()) {
			occupiedSeats.addAll(Arrays.asList(alreadyBooked.get("confirmed").split(",")));
		}
		if (alreadyBooked.get("pending") != null && !alreadyBooked.get("pending").isEmpty()) {
			occupiedSeats.addAll(Arrays.asList(alreadyBooked.get("pending").split(",")));
		}

		// 3. Check seat availability
		String[] requestedSeats = booking.getSeats().split(",");
		for (String seat : requestedSeats) {
			if (occupiedSeats.contains(seat.trim())) {
				throw new IllegalArgumentException("❌ Seat " + seat + " is already booked!");
			}
		}

		// 4. Save booking
		Bookings saved = brepo.save(booking);
		return bookingMapper.toDto(saved);
	}

	@Override
	@Transactional
	public BookingResponse updateBooking(Bookings bookingRequest) {
		logger.info("Updating booking with ID: {}", bookingRequest.getBookingId());

		return brepo.findById(bookingRequest.getBookingId()).map(existing -> {
			logger.info("Booking found. Updating fields...");

			// ✅ Update only allowed fields
			existing.setSeats(bookingRequest.getSeats());
			existing.setTotalPrice(bookingRequest.getTotalPrice());
			existing.setLanguage(bookingRequest.getLanguage());
			existing.setTitle(bookingRequest.getTitle());
			existing.setStatus(bookingRequest.getStatus());
			existing.setPayment(bookingRequest.getPayment());
			Bookings updated = brepo.save(existing);
			return bookingMapper.toDto(updated);

		}).orElseThrow(() -> {
			logger.error("Booking not found with ID: {}", bookingRequest.getBookingId());
			return new BookingNotFoundExpection("Booking not found with ID: " + bookingRequest.getBookingId());
		});
	}

	@Override
	public boolean deleteBooking(Long bookingID) {
		logger.info("Deleting booking with ID: {}", bookingID);
		if (!brepo.existsById(bookingID)) {
			throw new BookingNotFoundExpection("Booking not found with ID: " + bookingID);
		}
		brepo.deleteById(bookingID);
		return true;
	}

	@Override
	public Page<BookingResponse> findAllBookings(Pageable pageable) {
		Page<Bookings> bookingsPage = brepo.findAll(pageable);
		return bookingsPage.map(bookingMapper::toDto);
	}

	@Override
	public List<BookingResponse> getBookingByUserId(Long userId) {
		logger.info("Fetching bookings with UserId: {}", userId);
		List<Bookings> bookings = brepo.findByUserId(userId); // ✅ Now using entity type

		if (bookings.isEmpty()) {
			logger.error("No bookings found for User ID: {}", userId);
			throw new BookingNotFoundExpection("No bookings found for User ID: " + userId);
		}

		return bookings.stream().map(bookingMapper::toDto).toList();
	}

	@Override
	public BookingResponse getBookingByBookingId(Long bookingId) {
		Optional<Bookings> optionalBooking = brepo.findById(bookingId);

		if (optionalBooking.isEmpty()) {
			logger.error("Booking not found for ID: {}", bookingId);
			throw new BookingNotFoundExpection("Booking not found with ID: " + bookingId);
		}

		return bookingMapper.toDto(optionalBooking.get());
	}

	@Override
	public List<BookingResponse> getAllBooking() {
		List<Bookings> book = brepo.findAll();
		List<BookingResponse> bookings = bookingMapper.toDto(book);
		return bookings;
	}

	@Override
	public void updateStatus(Long bookingId, String status, String payment) {
		Bookings booking = brepo.findById(bookingId)
				.orElseThrow(() -> new RuntimeException("Booking not found with id " + bookingId));
		booking.setStatus(status);
		booking.setPayment(payment);
		brepo.save(booking);
	}

//	@Override
//	public List<BookingResponse> getBookingByTitle(String title) {
//		List<Bookings> bookings = brepo.findByTitle(title);
//
//		if (bookings.isEmpty()) {
//			logger.error("No bookings found for title: {}", title);
//			throw new BookingNotFoundExpection("No bookings found for title: " + title);
//		}
//
//		return bookings.stream().map(bookingMapper::toDto).toList();
//	}

	@Override
	public Map<String, String> getBookedSeats(Long movieId, String date, String showtime) {
		List<Bookings> bookings = brepo.findByMovieIdAndBookingDateAndShowtime(movieId, date, showtime);

		StringBuilder confirmedSeats = new StringBuilder();
		StringBuilder pendingSeats = new StringBuilder();

		for (Bookings booking : bookings) {
			if (booking.getSeats() != null) {
				if ("CONFIRMED".equalsIgnoreCase(booking.getStatus())) {
					if (confirmedSeats.length() > 0)
						confirmedSeats.append(",");
					confirmedSeats.append(booking.getSeats());
				} else if ("PENDING".equalsIgnoreCase(booking.getStatus())) {
					if (pendingSeats.length() > 0)
						pendingSeats.append(",");
					pendingSeats.append(booking.getSeats());
				}
			}
		}

		Map<String, String> result = new HashMap<>();
		result.put("confirmed", confirmedSeats.toString());
		result.put("pending", pendingSeats.toString());

		return result;
	}

	@Override
	public void validateBookingRules(BookingAddRequest booking) {
		LocalDate bookingDate = LocalDate.parse(booking.getBookingDate());
		if (bookingDate.isBefore(LocalDate.now())) {
			throw new IllegalArgumentException("❌ Cannot book for past dates");
		}

		// ✅ Ensure showtime format is valid: "h:mm a - h:mm a"
		String showtime = booking.getShowtime();
		String[] parts = showtime.split(" - ");
		if (parts.length != 2) {
			throw new IllegalArgumentException("❌ Invalid showtime format, must be 'hh:mm a - hh:mm a'");
		}

		// ✅ Normalize spaces before parsing
		String cleanedStart = parts[0].trim().replaceAll("\\u00A0", " ").replaceAll("\\s+", " ");
		String cleanedEnd = parts[1].trim().replaceAll("\\u00A0", " ").replaceAll("\\s+", " ");

		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("h:mm a", Locale.ENGLISH);
		LocalTime startTime = LocalTime.parse(cleanedStart, formatter);
		LocalTime endTime = LocalTime.parse(cleanedEnd, formatter);

		if (endTime.isBefore(startTime)) {
			throw new IllegalArgumentException("❌ Showtime end cannot be before start");
		}

		// ✅ Prevent expired showtime booking (today’s date & past end time)
		if (bookingDate.isEqual(LocalDate.now()) && endTime.isBefore(LocalTime.now())) {
			throw new IllegalArgumentException("❌ Cannot book expired showtime");
		}

		// ✅ Max 100 seats rule (split string by commas)
		if (booking.getSeats() != null && !booking.getSeats().isEmpty()) {
			String[] seatsArray = booking.getSeats().split(",");
			if (seatsArray.length > 100) {
				throw new IllegalArgumentException("❌ Cannot book more than 100 seats in one booking");
			}
		}
	}

}
