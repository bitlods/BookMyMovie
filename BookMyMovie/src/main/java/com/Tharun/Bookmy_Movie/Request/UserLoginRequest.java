package com.Tharun.Bookmy_Movie.Request;

import lombok.Data;

@Data
public class UserLoginRequest {

	private Long userId;
	private String email;
	private String phoneNo;
	private String password;
	
}
