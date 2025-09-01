package com.Tharun.Bookmy_Movie.Entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Movie {
	
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "movie_id") 
	private Long movieId;
	
	@NotNull
	private String title;
	
	
    @NotNull
    @Column(name = "image_url")
    private String imageUrl;
	
	
	@NotNull
    private String duration;
    
	@NotNull
	 @Column(name = "show_time")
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
	@Column(name = "release_date")
	private String releaseDate;

}
