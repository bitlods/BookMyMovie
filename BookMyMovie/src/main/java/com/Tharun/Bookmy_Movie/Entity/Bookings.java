package com.Tharun.Bookmy_Movie.Entity;


import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;

import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "bookings") 
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Bookings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "booking_id")
    private Long bookingId;

   
    private Long userId;

    private String username;

    private Long movieId;

    private String title;

    private String language;

    private String seats;
   
    private String showtime;

  
    private Double totalPrice;
    
    @Column(nullable = false)
    private String status = "PENDING";
    
 
    private String payment;
    

    private String bookingDate;
    
}
