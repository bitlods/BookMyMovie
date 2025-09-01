package com.Tharun.Bookmy_Movie.Responce;

import lombok.Data;

@Data
public class MovieResponse {
    
	private Long movieId;
	
	private String title;
	
	private String imageUrl;
	
    private String duration;
    
    private String showTime;
    
    private String language;
    
	private String genre;
	
	private Integer ticketprice;
    
    private String description;
    
    private String releaseDate;

}
