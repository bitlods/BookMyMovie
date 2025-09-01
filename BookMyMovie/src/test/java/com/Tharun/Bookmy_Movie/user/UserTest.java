//package com.Tharun.Bookmy_Movie.user;
//
//import static org.junit.jupiter.api.Assertions.assertEquals;
//
//import java.util.Optional;
//
//import org.junit.jupiter.api.Test;
//
//import com.Tharun.Bookmy_Movie.Entity.User;
//import com.Tharun.Bookmy_Movie.Repo.UserRepo;
//import com.Tharun.Bookmy_Movie.Service.UserService;
//
//public class UserTest {
//	
//	@Test
//	void testFindByEmail_UserExists() {
//	    when(UserRepo.findByEmail("test@example.com"))
//	        .thenReturn(Optional.of(User));
//	    User result;
//		try {
//			result = UserService.findByemail("test@example.com");
//		} catch (Exception e) {
//			// TODO Auto-generated catch block
//			e.printStackTrace();
//		}
//	    assertEquals("test@example.com", result.getEmail());
//	}
//
//}
