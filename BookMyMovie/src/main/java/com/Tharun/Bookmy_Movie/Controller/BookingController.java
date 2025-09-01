package com.Tharun.Bookmy_Movie.Controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.Tharun.Bookmy_Movie.Entity.Bookings;
import com.Tharun.Bookmy_Movie.Mapping.BookingMapper;
import com.Tharun.Bookmy_Movie.Request.BookingAddRequest;
import com.Tharun.Bookmy_Movie.Responce.BookingResponse;
import com.Tharun.Bookmy_Movie.Service.BookingService;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

	// AutoWired the bookingService for business Logical
	@Autowired
	private BookingService bookingService;

	private final BookingMapper bookingMapper;

	public BookingController(BookingMapper bookingMapper) {
		this.bookingMapper = bookingMapper;
	}

	// Add the new booking and valid that before adding
	@PostMapping("/addBooking")
	public ResponseEntity<BookingResponse> addBooking(@RequestBody BookingAddRequest booking) {
		System.out.println("Incoming Booking Payload: " + booking);
		bookingService.validateBookingRules(booking);
		Bookings book = bookingMapper.toEntity(booking);
		return ResponseEntity.ok(bookingService.addBooking(book));
	}

	// get booking by multiple detial
	@GetMapping("/user/{userId}")
	public ResponseEntity<List<BookingResponse>> getBookings(@PathVariable Long userId) {

		List<BookingResponse> bookings = null;

		if (userId == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "userId must be provided");
		} else {
			bookings = bookingService.getBookingByUserId(userId);
		}

		if (bookings.isEmpty()) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No bookings found form the User");
		}
		return ResponseEntity.ok(bookings);
	}



	// get booking by booking id
	@GetMapping("/{id}")
	public ResponseEntity<BookingResponse> getBookingsById(@PathVariable("id") Long bookingId) {
		if (bookingId == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Booking ID must be provided");
		}
		BookingResponse response = bookingService.getBookingByBookingId(bookingId);
		if (response == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No bookings found");
		}
		return ResponseEntity.ok(response);
	}

	// Delete booking
	@DeleteMapping("/{id}")
	public ResponseEntity<String> deleteBooking(@PathVariable("id") Long bookingId) {
		boolean deleted = bookingService.deleteBooking(bookingId);
		if (!deleted) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found for ID: " + bookingId);
		}
		return ResponseEntity.ok("Booking is Deleted you will get your refund"); // 204 No Content
	}

	// Cancel booking (User)
	@PutMapping("/cancel/{id}")
	public ResponseEntity<String> cancelBooking(@PathVariable Long id) {
		bookingService.updateStatus(id, "CANCELLED", "REFUNDED");
		return ResponseEntity.ok("Booking cancelled & payment refunded");
	}

	@GetMapping("/bookedSeats")
	public ResponseEntity<Map<String, String>> getBookedSeats(
	        @RequestParam Long movieId,
	        @RequestParam String date,
	        @RequestParam String showtime) {
	    return ResponseEntity.ok(bookingService.getBookedSeats(movieId, date, showtime));
	}

}
