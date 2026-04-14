package com.odworldshop.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.odworldshop.model.User;
import com.odworldshop.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getCurrentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }
}
