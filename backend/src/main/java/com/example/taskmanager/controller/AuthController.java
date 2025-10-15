package com.example.taskmanager.controller;

import com.example.taskmanager.dto.AuthResponse;
import com.example.taskmanager.dto.AuthRequest;
import com.example.taskmanager.model.User;
import com.example.taskmanager.security.JwtUtil;
import com.example.taskmanager.service.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserService userService;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService, JwtUtil jwtUtil) { this.userService = userService; this.jwtUtil = jwtUtil; }

    @PostMapping("/register")
    public User register(@RequestBody User u) {
        return userService.register(u);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody AuthRequest req) {
        Optional<User> ou = userService.findByEmail(req.getEmail());
        AuthResponse res = new AuthResponse();
        if (ou.isPresent()) {
            User user = ou.get();
            org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder enc = new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder();
            if (enc.matches(req.getPassword(), user.getPassword())) {
                res.setToken(jwtUtil.generateToken(user.getId(), user.getRole()));
                return res;
            }
        }
        throw new RuntimeException("Invalid credentials");
    }
}
