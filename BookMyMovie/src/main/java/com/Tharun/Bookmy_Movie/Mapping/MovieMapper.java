package com.Tharun.Bookmy_Movie.Mapping;

import java.util.List;

import org.mapstruct.Mapper;

import com.Tharun.Bookmy_Movie.Entity.Movie;
import com.Tharun.Bookmy_Movie.Request.MovieAddRequest;
import com.Tharun.Bookmy_Movie.Request.MovieRequest;
import com.Tharun.Bookmy_Movie.Responce.MovieResponse;

@Mapper(componentModel = "spring")
public interface MovieMapper {
    MovieResponse toDto(Movie movie);
    Movie toEntity(MovieRequest movie);
    List<MovieResponse> toDto(List<Movie> movies);
	Movie toEntity(MovieAddRequest movie);
}
