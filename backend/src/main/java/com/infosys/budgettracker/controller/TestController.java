package com.infosys.budgettracker.controller;

import com.infosys.budgettracker.model.UserEntity;
import com.infosys.budgettracker.service.UserService;
import com.infosys.budgettracker.service.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class TestController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    // DTO for signup request
    public static class SignupRequest {
        private String name;
        private String email;
        private String password;
        private String role; // USER or ADMIN

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }

    // DTO for login request
    public static class LoginRequest {
        private String email;
        private String password;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    @PostMapping("/register")
    public ResponseEntity<?> signup(@RequestBody SignupRequest signupRequest) {
        try {
            UserEntity user = new UserEntity();
            user.setName(signupRequest.getName());
            user.setEmail(signupRequest.getEmail());
            user.setPassword(signupRequest.getPassword());
            user.setRole(signupRequest.getRole());

            userService.signup(user.getName(), user.getEmail(), user.getPassword(), user.getRole());

            var response = new java.util.HashMap<String, Object>();
            response.put("message", "Registered successfully. Please login.");
            response.put("name", user.getName());
            response.put("email", user.getEmail());
            response.put("role", user.getRole());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new java.util.HashMap<String, String>() {{
                put("message", e.getMessage());
            }});
        }
    }
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        try {
            UserEntity user = userService.validateUser(loginRequest.getEmail(), loginRequest.getPassword());
            String token = jwtUtil.generateToken(user.getEmail());
            var response = new java.util.HashMap<String, String>();
            response.put("token", token);
            response.put("name", user.getName());
            response.put("role", user.getRole());
            response.put("email", user.getEmail());
            return ResponseEntity.ok()
                    .header("Authorization", "Bearer " + token)
                    .body(response);
        } catch (Exception e) {
            return ResponseEntity.status(401).body(new java.util.HashMap<String, String>() {{
                put("message", e.getMessage());
            }});
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {
        if (authentication == null || authentication.getPrincipal() == null) {
            return ResponseEntity.status(401).body(new java.util.HashMap<String, String>() {{
                put("message", "Unauthorized");
            }});
        }
        String email = authentication.getName();
        var userOpt = userService.getByEmail(email);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(404).body(new java.util.HashMap<String, String>() {{
                put("message", "User not found");
            }});
        }
        UserEntity user = userOpt.get();
        var response = new java.util.HashMap<String, Object>();
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        response.put("createdAt", user.getCreatedAt());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(Authentication authentication) {
        // Stateless JWT: nothing to invalidate server-side unless implementing a token blacklist.
        // This endpoint exists to allow the client to call it, then clear its local session.
        return ResponseEntity.ok(new java.util.HashMap<String, String>() {{
            put("message", "Logged out");
        }});
    }
}
