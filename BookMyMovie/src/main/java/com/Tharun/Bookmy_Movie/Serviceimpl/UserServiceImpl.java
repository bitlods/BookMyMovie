package com.Tharun.Bookmy_Movie.Serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.Tharun.Bookmy_Movie.Entity.User;
import com.Tharun.Bookmy_Movie.Expections.UserNotFoundException;
import com.Tharun.Bookmy_Movie.Mapping.UserMapper;
import com.Tharun.Bookmy_Movie.Repo.UserRepo;
import com.Tharun.Bookmy_Movie.Responce.UserResponse;
import com.Tharun.Bookmy_Movie.Service.UserService;

@Service
public class UserServiceImpl implements UserService {

	private final UserRepo userRepository;

	
	private static final Logger logger = LoggerFactory.getLogger(UserServiceImpl.class);
 
	private final UserMapper userMapper;
	
	@Autowired
    private PasswordEncoder passwordEncoder;
	
	public UserServiceImpl(UserRepo userRepository,UserMapper userMapper) {
		this.userRepository = userRepository;
		this.userMapper=userMapper; 
	}

	private UserResponse mapToResponse(User user) {
		UserResponse response = new UserResponse();
		response.setUserId(user.getUserId());
		response.setUsername(user.getUsername());
		response.setEmail(user.getEmail());
		response.setPhoneNo(user.getPhoneNo());
		response.setLocation(user.getLocation());
		response.setGender(user.getGender());
		response.setRole(user.getRole());
		return response;
	}

	@Override
	public UserResponse createUser(User user) {
		logger.info("Creating user with email: {}", user.getEmail());
		//covert request dto to entity
		//User saveuser=usemap.toEntity(user);
		if (userRepository.existsByEmail(user.getEmail())) {
		    throw new UserNotFoundException("Email already exists");
		}
		//save to databeses
		User savedUser = userRepository.save(user);
		
		//covert entity to response Dto
		return mapToResponse(savedUser);
	}

	@Override
	@Transactional
	public UserResponse updateUser(User user) {
		
		//User saveuser=usemap.toEntity(user);
		logger.info("Attempting to update user with email: {}", user.getEmail());
		User existingUser = userRepository.findByEmail(user.getEmail())
			.orElseThrow(() -> new UserNotFoundException("User not found: " + user.getEmail()));
		
		// Example update logic (you can modify fields as needed)
		existingUser.setUsername(user.getUsername());
		existingUser.setPhoneNo(user.getPhoneNo());
		existingUser.setLocation(user.getLocation());
		existingUser.setEmail(user.getEmail());
		existingUser.setGender(user.getGender());
		//save to databases
		User updatedUser = userRepository.save(existingUser);
		
		//covert to entity to response dto
		return mapToResponse(updatedUser);
	}
	
	@Override
	public boolean userExistsByEmail(String email) {
	    return userRepository.existsByEmail(email);
	}

	@Override
	public User findByEmail(String email) {
		User user = userRepository.findByEmail(email)
				.orElseThrow(() -> new UserNotFoundException("User not found with email: " + email));
		return user;
	}

	@Override
	public User findByUserId(Long id) {
		User user = userRepository.findById(id)
				.orElseThrow(() -> new UserNotFoundException("User not found with ID: " + id));
		return user;
	}

	@Override
	public User findByPhone(String phoneNo) {
		User user = userRepository.findByPhoneNo(phoneNo)
				.orElseThrow(() -> new UserNotFoundException("User not found with phone: " + phoneNo));
		return user;
	}

	@Override
	public User findByUsername(String username) {
		User user = userRepository.findByUsername(username)
				.orElseThrow(() -> new UserNotFoundException("User not found with username: " + username));
		return user;
	}
	
    @Override
	public Page<UserResponse> findAllUsers(String search, Pageable pageable) {
	    Page<User> users;
	    if (search != null && !search.isEmpty()) {
	        users = userRepository.findByUsernameContainingIgnoreCaseOrEmailContainingIgnoreCase(search, search, pageable);
	    } else {
	        users = userRepository.findAll(pageable);
	    }
	    return users.map(userMapper::toUserResponse);
	}


	@Override
	public boolean deleteById(Long id) {
		if (userRepository.existsById(id)) {
			userRepository.deleteById(id);
			return true;
		}
		return false;
	}

	@Override
	public boolean validatePhoneForUser(String email, String phoneNo) {
		return userRepository.findByEmail(email)
                .map(user -> user.getPhoneNo().equals(phoneNo)) // check phone matches
                .orElse(false);
	}

	@Override
	public void updatePassword(String email, String password) {
		userRepository.findByEmail(email).ifPresent(user -> {
            user.setPassword(passwordEncoder.encode(password)); // ✅ hash password
            userRepository.save(user);
        });
	}
}
