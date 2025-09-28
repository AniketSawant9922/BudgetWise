package com.infosys.budgettracker.service;

import com.infosys.budgettracker.model.UserEntity;
import com.infosys.budgettracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    // Signup with name, email, password, role
    public UserEntity signup(String name, String email, String password, String role) {
        String encryptedPassword = passwordEncoder.encode(password);

        // Check if email already exists
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already registered");
        }

        UserEntity user = new UserEntity();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(encryptedPassword);
        user.setRole(role);

        return userRepository.save(user);
    }

    // Validates user credentials and returns user entity
    public UserEntity validateUser(String email, String password) throws Exception {
        Optional<UserEntity> optionalUser = userRepository.findByEmail(email);

        if (optionalUser.isPresent()) {
            UserEntity user = optionalUser.get();

            if (passwordEncoder.matches(password, user.getPassword())) {
                return user;
            } else {
                throw new Exception("Invalid Password");
            }
        } else {
            throw new Exception("User not found");
        }
    }

    // Login returns JWT token
    public String login(String email, String password) throws Exception {
        UserEntity user = validateUser(email, password);
        return jwtUtil.generateToken(email);
    }

    // Helper to get user by email
    public Optional<UserEntity> getByEmail(String email) {
        return userRepository.findByEmail(email);
    }
}
