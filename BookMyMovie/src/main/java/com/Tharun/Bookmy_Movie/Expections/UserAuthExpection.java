package com.Tharun.Bookmy_Movie.Expections;

public class UserAuthExpection extends RuntimeException {

	private static final long serialVersionUID = 1L;
	
	public UserAuthExpection(String msg) {
		super(msg);
	}

}
