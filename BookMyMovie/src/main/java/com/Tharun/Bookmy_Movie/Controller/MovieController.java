package com.Tharun.Bookmy_Movie.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.Tharun.Bookmy_Movie.Entity.Movie;
import com.Tharun.Bookmy_Movie.Mapping.MovieMapper;
import com.Tharun.Bookmy_Movie.Request.MovieAddRequest;
import com.Tharun.Bookmy_Movie.Responce.MovieResponse;
import com.Tharun.Bookmy_Movie.Service.MovieService;

import io.swagger.v3.oas.annotations.parameters.RequestBody;

@RestController
@RequestMapping("/api/movies")
public class MovieController {
	
	//Autowired the bookingService for business Logical 
	@Autowired
	private MovieService service;
	
	// ✅ Get all movies with pagination
    @GetMapping("/allmovie")
    public ResponseEntity<Page<MovieResponse>> getAllMovies(
            @PageableDefault(size = 10, page = 0) Pageable pageable) {
        return ResponseEntity.ok(service.getAllMovies(pageable));
    }
    
    @GetMapping("/{id}")
	public ResponseEntity<MovieResponse> getMovie(@PathVariable Long id){
		if (id == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Movie ID must not exited");
		}
		MovieResponse movie=service.getmovie(id);
		return ResponseEntity.ok(movie);
	}

//    // Find movie by title
//    @GetMapping("/title/{title}")
//    public ResponseEntity<MovieResponse> findByTitle(@PathVariable String title) {
//        return ResponseEntity.ok(service.findByTitle(title));
//    }
//
//    // Find movies by language with pagination
//    @GetMapping("/language/{language}")
//    public ResponseEntity<Page<MovieResponse>> findByLanguage(
//            @PathVariable String language,
//            @PageableDefault(size = 10, page = 0) Pageable pageable) {
//        return ResponseEntity.ok(service.findByLanguage(language, pageable));
//    }
}
