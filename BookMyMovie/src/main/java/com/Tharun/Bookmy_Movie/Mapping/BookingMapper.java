package com.Tharun.Bookmy_Movie.Mapping;

import java.util.List;

import org.mapstruct.Mapper;

import com.Tharun.Bookmy_Movie.Entity.Bookings;
import com.Tharun.Bookmy_Movie.Request.BookingAddRequest;
import com.Tharun.Bookmy_Movie.Request.BookingRequest;
import com.Tharun.Bookmy_Movie.Responce.BookingResponse;

@Mapper(componentModel = "spring")
public interface BookingMapper {
    BookingResponse toDto(Bookings booking);  
    Bookings toEntity(BookingRequest booking);
	Bookings toEntity(BookingAddRequest booking);
	List<BookingResponse> toDto(List<Bookings> book);
}
