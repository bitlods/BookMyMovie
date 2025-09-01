package com.Tharun.Bookmy_Movie.Service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import com.Tharun.Bookmy_Movie.Entity.User;
import com.Tharun.Bookmy_Movie.Responce.UserResponse;

@Component
public interface UserService {

    public UserResponse createUser(User user);

    public UserResponse updateUser(User user);

    public User findByUsername(String username);

    public User findByEmail(String email);

    public User findByUserId(Long id);

    public Page<UserResponse> findAllUsers(String search, Pageable pageable);

    public boolean deleteById(Long id);

    public User findByPhone(String phone);

	public boolean userExistsByEmail(String email);
  
	public boolean validatePhoneForUser(String email, String phoneNo);

	public void updatePassword(String email, String password);
}
