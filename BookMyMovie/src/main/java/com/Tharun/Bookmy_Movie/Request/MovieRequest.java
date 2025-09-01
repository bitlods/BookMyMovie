package com.Tharun.Bookmy_Movie.Request;

import jakarta.persistence.Column;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class MovieRequest {
	
	@NotNull
	private Long movieId;
	
	@NotNull
	private String title;


	@NotNull
	private String imageUrl;
	
	@NotNull
	private String duration;

	@NotNull
	private String showTime;

	@NotNull
	private String language;

	@NotNull
	private String genre;
	
	@NotNull
	private Integer ticketprice;
	
	@NotNull
	@Column(length = 1000)
	private String description;
	
	
	@NotNull
	private String releaseDate;


}
