package com.Tharun.Bookmy_Movie.Serviceimpl;

import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import com.Tharun.Bookmy_Movie.Entity.Movie;
import com.Tharun.Bookmy_Movie.Expections.MovieNotFoundException;
import com.Tharun.Bookmy_Movie.Mapping.MovieMapper;
import com.Tharun.Bookmy_Movie.Repo.MovieRepo;
import com.Tharun.Bookmy_Movie.Responce.MovieResponse;
import com.Tharun.Bookmy_Movie.Service.MovieService;

@Service
public class MovieServiceImpl implements MovieService {

	private final MovieRepo movieRepo;
	private static final Logger logger = LoggerFactory.getLogger(MovieServiceImpl.class);

	@Autowired
	private MovieMapper movieMapper;
	
	public MovieServiceImpl(MovieRepo movieRepo,MovieMapper movieMapper) {
		this.movieRepo = movieRepo;
		this.movieMapper=movieMapper;
	}

	@Override
	public MovieResponse addMovie(Movie movie) {
		logger.info("Creating movie with title: {}, language: {}", movie.getTitle(), movie.getLanguage());
		 // Convert request DTO to entity
	     // Movie m = movieMapper.toEntity(movie);

	    // Save entity to database
	    Movie mov = movieRepo.save(movie);

	    // Convert saved entity to response DTO
	    return movieMapper.toDto(mov);
	}

	@Override
	public MovieResponse updateMovie(Movie movieRequest) {
	    logger.info("Attempting to update movie with ID: {}", movieRequest.getMovieId());

	    return movieRepo.findById(movieRequest.getMovieId()).map(existing -> {
	        logger.info("Movie found. Updating fields...");

	        // Update fields from request
	        existing.setTitle(movieRequest.getTitle());
	        existing.setDuration(movieRequest.getDuration());
	        existing.setShowTime(movieRequest.getShowTime());
	        existing.setLanguage(movieRequest.getLanguage());
	        existing.setDescription(movieRequest.getDescription());
	        existing.setGenre(movieRequest.getGenre());    
	        existing.setReleaseDate(movieRequest.getReleaseDate());
	        existing.setImageUrl(movieRequest.getImageUrl());

	        Movie updated = movieRepo.save(existing);
	        return movieMapper.toDto(updated);

	    }).orElseThrow(() -> {
	        logger.error("Movie not found with ID: {}", movieRequest.getMovieId());
	        return new MovieNotFoundException("Movie not found with ID: " + movieRequest.getMovieId());
	    });
	}


	@Override
	public boolean deleteMovie(Long id) {
		logger.info("Deleting movie with ID: {}", id);
		if (movieRepo.existsById(id)) {
			movieRepo.deleteById(id);
			logger.info("Movie deleted successfully with ID: {}", id);
			return true;
		} else {
			logger.warn("Movie not found for deletion with ID: {}", id);
			throw new MovieNotFoundException("Movie not found with ID: " + id);
		}
	}

	@Override
	public Page<MovieResponse> getAllMovies(Pageable pageable) {
	    logger.info("Fetching all movies with pagination: page={}, size={}", 
	                 pageable.getPageNumber(), pageable.getPageSize());

	    Page<Movie> mov = movieRepo.findAll(pageable);
	    return mov.map(movieMapper::toDto); 
	}


	@Override
	public MovieResponse findByTitle(String title) {
		logger.info("Searching for movie with title: {}", title);

		Optional<Movie> movieOptional = movieRepo.findByTitle(title);
		if (movieOptional.isEmpty()) {
			logger.error("Movie not found with title: {}", title);
			throw new MovieNotFoundException("Movie not found with title: " + title);
		}
		Movie m= movieOptional.get();

		return movieMapper.toDto(m);
	}

	@Override
	public Page<MovieResponse> findByLanguage(String language, Pageable pageable) {
	    logger.info("Searching movies in language: {} with pagination", language);
	    Page<Movie> moviePage = movieRepo.findByLanguageIgnoreCase(language, pageable);
	    return moviePage.map(movieMapper::toDto);
	}

	@Override
	public MovieResponse getmovie(Long id) {
		Movie m=movieRepo.findById(id).orElseThrow();
		return movieMapper.toDto(m);
	}

}
