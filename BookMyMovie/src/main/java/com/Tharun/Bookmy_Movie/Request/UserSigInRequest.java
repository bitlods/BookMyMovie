package com.Tharun.Bookmy_Movie.Request;


import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UserSigInRequest {
	
	@NotNull
	private String username;
	
	@NotNull
	private String phoneNo;

	@NotNull
	private String email;
	
	@NotNull
	private String location;
	
	@NotNull
	private String gender;
	
	@NotNull
	private String password;
}
