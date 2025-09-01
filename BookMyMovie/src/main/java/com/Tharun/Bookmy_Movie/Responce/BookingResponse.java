package com.Tharun.Bookmy_Movie.Responce;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class BookingResponse {
	
	private Long bookingId;

	private Long userId;

	private String username;

	private Long movieId;

	private String title;
	
	private String language;
	
	private String seats;
	
	private String showtime;
	 
	private double totalPrice;

    private String status;
    
    private String payment;

    private String bookingDate;
}
