package com.Tharun.Bookmy_Movie.Repo;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Tharun.Bookmy_Movie.Entity.User;

@Repository
public interface UserRepo extends JpaRepository<User, Long> {

	public Optional<User> findByEmail(String email);

	public Optional<User> findByPhoneNo(String phoneNo);


	public Optional<User> findByUsername(String username);
	
        

	public boolean existsByEmail(String email);

	public Page<User> findByUsernameContainingIgnoreCaseOrEmailContainingIgnoreCase(String search, String search2,
			Pageable pageable);
}
