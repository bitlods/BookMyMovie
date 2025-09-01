//package com.Tharun.Bookmy_Movie.Runner;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.boot.CommandLineRunner;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.stereotype.Component;
//
//import com.Tharun.Bookmy_Movie.Service.UserService;
//
//import com.Tharun.Bookmy_Movie.utitls.MyMailUtil;
//
//import jakarta.mail.MessagingException;
//
//@Component
//public class AdminRunner implements CommandLineRunner {
//	private PasswordEncoder pass;
//	public AdminRunner(PasswordEncoder pass) {
//		this.pass = pass;
//	}
//
//	@Value("${master.user.name}")
//	private String username;
//
//	@Value("${master.user.email}")
//	private String email;
//
//	@Value("${master.user.password}")
//	private String password;
//
//	@Value("${master.user.phoneNo}")
//	private String phoneNo;
//
//	@Value("${master.user.location}")
//	private String location;
//
//	@Value("${master.user.gender}")
//	private String gender;
//	
//	@Autowired
//	private UserService userService;
//
//	@Autowired
//	private MyMailUtil mailUtil;
//
//	@Override
//	public void run(String... args) {
////		try {
////			userService.findByUsername(username);
////			System.out.println("Admin already exists: " + username);
////		} catch (UserNotFoundException e) {
////			User user = new User();
////			user.setUsername(username);
////			user.setEmail(email);
////			user.setPhoneNo(phoneNo);
////			user.setGender(gender);
////			user.setLocation(location);
////			user.setPassword(pass.encode(password));
////			user.setRole(Role.ADMIN);
////            
////			UserResponse createdUser = userService.createUser(user);
////
////			if (createdUser != null) {
////				sendAdminCredentialsInNewThread(createdUser.getEmail(), username, password);
////			}
////		}
//	}
//
////	private void sendAdminCredentialsInNewThread(String toEmail, String username, String password) {
////		new Thread(() -> {
////			try {
////				String subject = "Welcome Admin 😊 Check Your Credential";
////				mailUtil.sendUserCredentials(toEmail, subject, username, password);
////				System.out.println("✅ Admin credentials sent to: " + toEmail);
////			} catch (MessagingException e) {
////				System.err.println("❌ Error sending admin credentials: " + e.getMessage());
////			}
////		}).start();
////	}
//}
