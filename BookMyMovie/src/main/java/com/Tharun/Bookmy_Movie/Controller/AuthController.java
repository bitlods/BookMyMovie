package com.Tharun.Bookmy_Movie.Controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.Tharun.Bookmy_Movie.Constant.Role;
import com.Tharun.Bookmy_Movie.Entity.User;
import com.Tharun.Bookmy_Movie.Expections.UserNotFoundException;
import com.Tharun.Bookmy_Movie.Mapping.UserMapper;
import com.Tharun.Bookmy_Movie.Request.UserForgetRequest;
import com.Tharun.Bookmy_Movie.Request.UserLoginRequest;
import com.Tharun.Bookmy_Movie.Request.UserSigInRequest;
import com.Tharun.Bookmy_Movie.Responce.UserResponse;
import com.Tharun.Bookmy_Movie.Serviceimpl.UserServiceImpl;
import com.Tharun.Bookmy_Movie.utitls.JwtUtil;
import com.Tharun.Bookmy_Movie.utitls.MyMailUtil;

import jakarta.mail.MessagingException;
@RestController
@RequestMapping("/auth")
public class AuthController {

	private final UserServiceImpl userService;
	private final PasswordEncoder password;
	private final JwtUtil jwtUtil;
	private final MyMailUtil mail;
	private final UserMapper usemap;

	public AuthController(UserServiceImpl userService, PasswordEncoder password, JwtUtil jwtUtil, MyMailUtil mail,UserMapper usemap) {
		this.userService = userService;
		this.password = password;
		this.jwtUtil = jwtUtil;
		this.mail=mail;
		this.usemap=usemap;
	}

	@PostMapping("/signup")
	public ResponseEntity<?> userSignUpHandler(@RequestBody UserSigInRequest request) {

		// 1. Null check before calling .isEmpty()
		if (request.getLocation() == null || request.getLocation().isEmpty() || request.getEmail() == null
				|| request.getEmail().isEmpty() || request.getUsername() == null || request.getUsername().isEmpty()
				|| request.getPassword() == null || request.getPassword().isEmpty() || request.getPhoneNo() == null
				|| request.getPhoneNo().isEmpty() || request.getGender() == null || request.getGender().isEmpty()) {
			throw new UserNotFoundException("Invalid user data: All fields are required.");
		}

		// 2. Check if user already exists by email
		if (userService.userExistsByEmail(request.getEmail())) {
		    throw new RuntimeException("Email already exists");
		}

		// 3. Build the user entity and encode password
		User newUser = new User();
		newUser.setUsername(request.getUsername());
		newUser.setGender(request.getGender());
		newUser.setPhoneNo(request.getPhoneNo());
		newUser.setEmail(request.getEmail());
		newUser.setLocation(request.getLocation());
		newUser.setPassword(password.encode(request.getPassword()));
		newUser.setRole(Role.USER);

		// 4. Save the user
		UserResponse createdUser = userService.createUser(newUser);
		if(createdUser!=null) {
			try {
				mail.sendUserCredentials(createdUser.getEmail(), "Welcome New User 😊 Check Your Credential",createdUser.getUsername(), request.getPassword());
			} catch (MessagingException e) {
				System.out.println("The mail is not send"+e.getMessage());
			}
		}
		return ResponseEntity.ok("User registered successfully! Please login to continue.");
	}

	@PostMapping("/signin")
	public Map<String, String> userSignInHandler(@RequestBody UserLoginRequest request) {
		
		// 1. Null check before calling .isEmpty()
		 if ((request.getUserId() == null) &&
			        (request.getEmail() == null || request.getEmail().isEmpty()) &&
			        (request.getPhoneNo() == null || request.getPhoneNo().isEmpty())) {
			        throw new UserNotFoundException("Provide at least one of: userId, email, or phoneNo");
			    }

		//2.Check the password
		if (request.getPassword() == null || request.getPassword().isEmpty()) {
			throw new UserNotFoundException("Password is required");
		}

		System.out.println(request.getEmail());

		User findUser = null;

		//3.Get the data from databases
		if (request.getEmail() != null && !request.getEmail().isEmpty()) {
			findUser = userService.findByEmail(request.getEmail());
		} else if (request.getPhoneNo() != null && !request.getPhoneNo().isEmpty()) {
			findUser = userService.findByPhone(request.getPhoneNo());
		} else if (request.getUserId() != null) {
			findUser = userService.findByUserId(request.getUserId());
		}

		//4.Check for the user data
		if(findUser == null) {
			throw new UserNotFoundException("User not found");
		}
        
		UserResponse findUsers=usemap.toDto(findUser);
		
		//5.verify the password
		if (!password.matches(request.getPassword(), findUser.getPassword())) {
			throw new UserNotFoundException("Incorrect password");
		}

		//6.Send the data
		Map<String, Object> claims = new HashMap<>();
		claims.put("userId", findUsers.getUserId());
		claims.put("username", findUsers.getUsername());
		claims.put("PhoneNo", findUsers.getPhoneNo());
		claims.put("email", findUsers.getEmail()); 
		claims.put("gender", findUsers.getGender());
		claims.put("location", findUsers.getLocation());
		
		if (findUsers.getRole().equals(Role.ADMIN)) {
			claims.put("role", "ADMIN");
		} else {
			claims.put("role", "USER");
		}
		Map<String, String> response = new HashMap<>();
		response.put("status", "success");
		response.put("token", jwtUtil.generateToken(findUser.getEmail(), claims));
		return response;
	}
	
	@PostMapping("/users/{id}")
	public ResponseEntity<?> updateUserHandler(
	        @PathVariable Long id,
	        @RequestBody UserSigInRequest request) {

//		Long ids= Long.parseLong(id);
	    // 1. Find the existing user
	    User existingUser = userService.findByUserId(id);

	    // 2. Update only non-null fields
	    if (request.getUsername() != null && !request.getUsername().isEmpty()) {
	        existingUser.setUsername(request.getUsername());
	    }
	    if (request.getGender() != null && !request.getGender().isEmpty()) {
	        existingUser.setGender(request.getGender());
	    }
	    if (request.getPhoneNo() != null && !request.getPhoneNo().isEmpty()) {
	        existingUser.setPhoneNo(request.getPhoneNo());
	    }
	    if (request.getEmail() != null && !request.getEmail().isEmpty()) {
	        // Prevent duplicate email usage by another user
	        if (!request.getEmail().equals(existingUser.getEmail())
	                && userService.userExistsByEmail(request.getEmail())) {
	            throw new RuntimeException("Email already exists");
	        }
	        existingUser.setEmail(request.getEmail());
	    }
	    if (request.getLocation() != null && !request.getLocation().isEmpty()) {
	        existingUser.setLocation(request.getLocation());
	    }
	    if (request.getPassword() != null && !request.getPassword().isEmpty()) {
	        existingUser.setPassword(password.encode(request.getPassword()));
	    }
	    // 3. Save updates
	    UserResponse updatedUser = userService.updateUser(existingUser);

	    return ResponseEntity.ok(updatedUser);
	}
	
	@GetMapping("/users/{id}")
	public ResponseEntity<?> getuser(@PathVariable Long id){
		//Long ids= Long.parseLong(id);
	    User existingUser = userService.findByUserId(id);
		return ResponseEntity.ok(existingUser);
	}
	
	@PostMapping("/forget")
	public ResponseEntity<?> userForgetpassword(@RequestBody UserForgetRequest request) {

	    if (request.getEmail() == null || request.getEmail().isEmpty()
	            || request.getPassword() == null || request.getPassword().isEmpty()
	            || request.getPhoneNo() == null || request.getPhoneNo().isEmpty()) {
	        throw new UserNotFoundException("Invalid user data: All fields are required.");
	    }

	    if (!userService.userExistsByEmail(request.getEmail())) {
	        throw new RuntimeException("Email does not exist");
	    }

	    if (!userService.validatePhoneForUser(request.getEmail(), request.getPhoneNo())) {
	        throw new RuntimeException("Phone number does not match our records.");
	    }

	    userService.updatePassword(request.getEmail(), request.getPassword());

	    return ResponseEntity.ok("Password updated successfully!");
	}
}
