package com.Tharun.Bookmy_Movie.Serviceimpl;

import com.Tharun.Bookmy_Movie.Entity.User;
import com.Tharun.Bookmy_Movie.Repo.UserRepo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CustomUserService implements UserDetailsService {

    @Autowired
    private UserRepo userRepo;

    @Override
    public UserDetails loadUserByUsername(String identifier) throws UsernameNotFoundException {
        Optional<User> userOpt = Optional.empty();

        try {
            String userId = (identifier);
            userOpt = userRepo.findByEmail(userId);
        } catch (NumberFormatException e) {
           e.printStackTrace();
        }

        if (userOpt.isEmpty()) {
            userOpt = userRepo.findByEmail(identifier);
        }


        if (userOpt.isEmpty()) {
            userOpt = userRepo.findByPhoneNo(identifier);
        }

        User user = userOpt.orElseThrow(() ->
                new UsernameNotFoundException("User not found with identifier: " + identifier));

       
        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .roles(user.getRole().name()) 
                .build();
    }
}
