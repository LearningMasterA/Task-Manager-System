package com.example.taskmanager.service;

import com.example.taskmanager.model.User;
import com.example.taskmanager.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {
    private final UserRepository repo;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserService(UserRepository repo) { this.repo = repo; }

    public User register(User user) {
        user.setPassword(encoder.encode(user.getPassword()));
        if (user.getRole()==null) user.setRole("ROLE_USER");
        return repo.save(user);
    }

    public Optional<User> findByEmail(String email) { return repo.findByEmail(email); }

    public Optional<User> findById(String id) { return repo.findById(id); }
}
