package com.Tharun.Bookmy_Movie.Responce;

import com.Tharun.Bookmy_Movie.Constant.Role;

import lombok.Data;

@Data
public class UserResponse {
	
	    private Long userId;

	    private String username;
	    
	    private String phoneNo;
	    
	    private String email;

	    private String gender;

	    private String Location;
	
	    private Role role;

}
