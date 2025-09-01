package com.Tharun.Bookmy_Movie.Request;

import jakarta.validation.constraints.NotNull;

public class UserupdateRequest {
	
	@NotNull
	private Long userId;
	
	@NotNull
	private String username;
	
	@NotNull
	private String email;
	
	@NotNull
	private String phoneNo;

	@NotNull
	private String gender;
	
	@NotNull
	private String location;
	
	@NotNull
	private String password;

}
