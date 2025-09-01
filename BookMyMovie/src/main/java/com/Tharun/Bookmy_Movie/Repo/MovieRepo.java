package com.Tharun.Bookmy_Movie.Repo;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Tharun.Bookmy_Movie.Entity.Movie;
@Repository
public interface MovieRepo extends JpaRepository<Movie, Long>{
	public Optional<Movie> findByTitle(String title);
	public Page<Movie> findByLanguageIgnoreCase(String language, Pageable pageable);
}
