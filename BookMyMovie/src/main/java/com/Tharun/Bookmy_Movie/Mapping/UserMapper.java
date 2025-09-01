package com.Tharun.Bookmy_Movie.Mapping;

import org.mapstruct.Mapper;

import com.Tharun.Bookmy_Movie.Entity.User;

import com.Tharun.Bookmy_Movie.Responce.UserResponse;

@Mapper(componentModel = "spring")
public interface UserMapper {
//    AuthResponse toDto(User user);
//    User toEntity(UserSigInRequest user);
    UserResponse toDto(User user);
    UserResponse toUserResponse(User user);
}
