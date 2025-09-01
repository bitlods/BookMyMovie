package com.Tharun.Bookmy_Movie.Service;



import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import com.Tharun.Bookmy_Movie.Entity.Movie;
import com.Tharun.Bookmy_Movie.Responce.MovieResponse;

@Component
public interface MovieService {
	public MovieResponse addMovie(Movie movie);
    public MovieResponse updateMovie(Movie movie);
    public boolean deleteMovie(Long id);
    public Page<MovieResponse> getAllMovies(Pageable pageable);
    public MovieResponse findByTitle(String title);
    public Page<MovieResponse> findByLanguage(String language, Pageable pageable);
    public MovieResponse getmovie(Long id);
}
