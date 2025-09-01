package com.Tharun.Bookmy_Movie.Request;

import jakarta.persistence.Column;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UserForgetRequest {
	@Email
	@NotNull
	@Column(unique = true)
	private String email;
	
	@NotNull
	private String phoneNo;
	
	@NotNull
	private String password; 
}
