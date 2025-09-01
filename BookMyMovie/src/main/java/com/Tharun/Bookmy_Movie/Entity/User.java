package com.Tharun.Bookmy_Movie.Entity;

import jakarta.persistence.Id;

import com.Tharun.Bookmy_Movie.Constant.Role;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public class User {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long userId;

	@NotNull
	private String username;

	@NotNull
	private String phoneNo;

	@Email
	@NotNull
	@Column(unique = true)
	private String email;
	
	@NotNull
	private String location;
	
	@NotNull
	private String gender;
	
	@NotNull
	private String password;

	@Enumerated(EnumType.STRING)
	private Role role;

}
