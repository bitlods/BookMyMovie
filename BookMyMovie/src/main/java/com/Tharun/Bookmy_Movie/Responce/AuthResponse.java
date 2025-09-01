package com.Tharun.Bookmy_Movie.Responce;

import lombok.Data;

@Data
public class AuthResponse {
	private String jwtToken;
    private String message;
}
