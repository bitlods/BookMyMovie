package com.Tharun.Bookmy_Movie.Request;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class BookingRequest {

	@NotNull
    private Long bookingId;

    @NotNull
    private Long userId;

    @NotNull
    private String username;

    @NotNull
    private Long movieId;

    @NotNull
    private String title;

    @NotNull
    private String language;

    @NotNull
    private String seats;
    
    @NotNull
    private String showtime;

    @NotNull
    private Double totalPrice;

    @NotNull
    private String status;
    
    @NotNull
    private String payment;
    
    @NotNull
    private String bookingDate;
}
