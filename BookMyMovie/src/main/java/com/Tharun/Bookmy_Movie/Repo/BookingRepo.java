package com.Tharun.Bookmy_Movie.Repo;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.Tharun.Bookmy_Movie.Entity.Bookings;

@Repository
public interface BookingRepo extends JpaRepository<Bookings, Long> {   
    public List<Bookings> findByUserId(Long userId);

	public List<Bookings> findByTitle(String title);

	@Query("SELECT b.seats FROM Bookings b WHERE b.movieId = :movieId AND b.bookingDate = :date AND b.showtime = :showtime")
    List<String> findBookedSeats(@Param("movieId") Long movieId,  @Param("date") String date,  @Param("showtime") String showtime);

	public List<Bookings> findByMovieIdAndBookingDateAndShowtime(Long movieId, String date, String showtime);
}
