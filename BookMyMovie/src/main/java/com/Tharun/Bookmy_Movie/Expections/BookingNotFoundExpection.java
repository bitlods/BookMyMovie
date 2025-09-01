package com.Tharun.Bookmy_Movie.Expections;

public class BookingNotFoundExpection extends RuntimeException {

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	
	public BookingNotFoundExpection(String msg) {
		super(msg);
	}

}
