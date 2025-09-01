package com.Tharun.Bookmy_Movie.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import com.Tharun.Bookmy_Movie.Entity.Bookings;
import com.Tharun.Bookmy_Movie.Request.BookingAddRequest;
import com.Tharun.Bookmy_Movie.Responce.BookingResponse;

@Component
public interface BookingService {
      public BookingResponse addBooking(Bookings booking);
      public BookingResponse updateBooking(Bookings booking);
      public boolean deleteBooking(Long bookingID);
      public BookingResponse getBookingByBookingId(Long bookingId);
      public Page<BookingResponse> findAllBookings(Pageable pageable);
     //public List<BookingResponse> getBookingByTitle(String title);
      public List<BookingResponse> getBookingByUserId(Long userId);
      public List<BookingResponse> getAllBooking();
      public void updateStatus(Long bookingId, String status, String payment);
      public Map<String, String> getBookedSeats(Long movieId, String date, String showtime);
	  public void validateBookingRules(BookingAddRequest booking);
}
