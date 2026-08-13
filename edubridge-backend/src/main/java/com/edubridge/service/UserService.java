package com.edubridge.service;

import com.edubridge.dto.LoginRequest;
import com.edubridge.dto.RegisterRequest;
import com.edubridge.dto.UserDTO;
import com.edubridge.entity.*;
import com.edubridge.repository.MentorProfileRepository;
import com.edubridge.repository.StudentProfileRepository;
import com.edubridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentProfileRepository studentProfileRepository;

    @Autowired
    private MentorProfileRepository mentorProfileRepository;

    public UserDTO registerUser(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email address already registered!");
        }

        User user = new User(request.getName(), request.getEmail(), request.getPassword(), request.getRole());
        User savedUser = userRepository.save(user);

        if (request.getRole() == Role.STUDENT) {
            StudentProfile profile = new StudentProfile(
                    savedUser,
                    request.getDepartment() != null ? request.getDepartment() : "Computer Science",
                    request.getYearOfStudy() != null ? request.getYearOfStudy() : "3rd Year",
                    request.getBio() != null ? request.getBio() : "Aspiring developer eager to learn.",
                    request.getInterests() != null ? request.getInterests() : "Software Engineering, Web Development"
            );
            studentProfileRepository.save(profile);
        } else if (request.getRole() == Role.MENTOR) {
            MentorProfile profile = new MentorProfile(
                    savedUser,
                    request.getJobTitle() != null ? request.getJobTitle() : "Software Engineer",
                    request.getCompany() != null ? request.getCompany() : "Tech Company",
                    request.getYearsOfExperience() != null ? request.getYearsOfExperience() : 3,
                    request.getExpertise() != null ? request.getExpertise() : "Java, React, System Design",
                    request.getBio() != null ? request.getBio() : "Passionate about mentoring students and sharing industry guidance.",
                    request.getAvailableSlots() != null ? request.getAvailableSlots() : "Weekends 10 AM - 12 PM"
            );
            mentorProfileRepository.save(profile);
        }

        return new UserDTO(savedUser);
    }

    public UserDTO loginUser(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password!"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid email or password!");
        }

        if (user.getStatus() == UserStatus.INACTIVE) {
            throw new RuntimeException("Your account is deactivated. Please contact support or admin.");
        }

        return new UserDTO(user);
    }

    public UserDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + id));
        return new UserDTO(user);
    }

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserDTO::new)
                .collect(Collectors.toList());
    }

    public UserDTO updateUserStatus(Long userId, UserStatus status) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        user.setStatus(status);
        return new UserDTO(userRepository.save(user));
    }
}
