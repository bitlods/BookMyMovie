package com.Tharun.Bookmy_Movie.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.Tharun.Bookmy_Movie.Entity.Bookings;
import com.Tharun.Bookmy_Movie.Entity.Movie;
import com.Tharun.Bookmy_Movie.Mapping.BookingMapper;
import com.Tharun.Bookmy_Movie.Mapping.MovieMapper;
import com.Tharun.Bookmy_Movie.Mapping.UserMapper;
import com.Tharun.Bookmy_Movie.Request.BookingRequest;
import com.Tharun.Bookmy_Movie.Request.MovieAddRequest;
import com.Tharun.Bookmy_Movie.Request.MovieRequest;
import com.Tharun.Bookmy_Movie.Responce.BookingResponse;
import com.Tharun.Bookmy_Movie.Responce.MovieResponse;
import com.Tharun.Bookmy_Movie.Responce.UserResponse;
import com.Tharun.Bookmy_Movie.Service.BookingService;
import com.Tharun.Bookmy_Movie.Service.MovieService;
import com.Tharun.Bookmy_Movie.Service.UserService;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

	// AutoWired the bookingService for business Logical
	@Autowired
	private BookingService bookingService;
	@Autowired
	private MovieService MovieService;

	private MovieMapper movieMapper;

	private BookingMapper bookMapper;
	
	@Autowired
	private UserService userService;

	public AdminController(MovieMapper movieMapper, BookingMapper bookMapper) {
		this.movieMapper = movieMapper;
		this.bookMapper = bookMapper;
	}

	// Add the new Movie and valid that before adding
	@PostMapping("/addMovie")
	public ResponseEntity<MovieResponse> addMovie(@RequestBody MovieAddRequest booking) {
		Movie movie = movieMapper.toEntity(booking);
		return ResponseEntity.ok(MovieService.addMovie(movie));
	}

	// get all users (with optional search)
	@GetMapping("/getAllUsers")
	public ResponseEntity<Page<UserResponse>> getAllUsers(
	        @RequestParam(defaultValue = "0", required = false) int page,
	        @RequestParam(defaultValue = "10", required = false) int size,
	        @RequestParam(defaultValue = "id", required = false) String sortBy,
	        @RequestParam(defaultValue = "asc", required = false) String order,
	        @RequestParam(required = false) String search) {

	    Sort sort = order.equalsIgnoreCase("desc")
	                ? Sort.by(sortBy).descending()
	                : Sort.by(sortBy).ascending();

	    Pageable pageable = PageRequest.of(page, size, sort);

	    Page<UserResponse> users;
			users = userService.findAllUsers(search, pageable);
		
	    return ResponseEntity.ok(users);
	}
	
//	//get booking by multiple detials
	@GetMapping("/bookings")
	public ResponseEntity<List<BookingResponse>> getBookings() {
		List<BookingResponse> b= bookingService.getAllBooking();
		return ResponseEntity.ok(b);
	}

	// update the Existing Booking
	@PutMapping("/update")
	public ResponseEntity<BookingResponse> updateBooking(@RequestBody BookingRequest booking) {
		if (booking.getBookingId() == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Booking ID must be provided for update");
		}

		Bookings book = bookMapper.toEntity(booking);
		BookingResponse updated = bookingService.updateBooking(book);

		if (updated == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND,
					"Booking not found for ID: " + booking.getBookingId());
		}
		return ResponseEntity.ok(updated);
	}

	// Delete Movie
	@DeleteMapping("/movies/{id}")
	public ResponseEntity<String> deleteBooking(@PathVariable("id") Long MovieId) {
		boolean deleted = MovieService.deleteMovie(MovieId);
		if (!deleted) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + MovieId);
		}
		return ResponseEntity.ok("The Movie As been removed"); // 202 ok
	}

	// update the Existing Movie
	@PutMapping("/updateMovie")
	public ResponseEntity<MovieResponse> updateMovie(@RequestBody MovieRequest movie) {
		if (movie.getMovieId() == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Movie ID must be provided for update");
		}

		Movie movies = movieMapper.toEntity(movie);
		MovieResponse updated = MovieService.updateMovie(movies);

		if (updated == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + movie.getMovieId());
		}
		return ResponseEntity.ok(updated);
	}

	@GetMapping("/movies/{id}")
	public ResponseEntity<MovieResponse> getMovie(@PathVariable Long id){
		if (id == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Movie ID must not exited");
		}
		MovieResponse movie=MovieService.getmovie(id);
		return ResponseEntity.ok(movie);
	}
	
	 @PutMapping("/confirm/{id}")
	 public ResponseEntity<String> confirmBooking(@PathVariable Long id) {
	        bookingService.updateStatus(id, "CONFIRMED", "PAID");
	        return ResponseEntity.ok("Booking confirmed successfully");
      }
}
