package com.edubridge.service;

import com.edubridge.dto.StudentProfileDTO;
import com.edubridge.entity.StudentProfile;
import com.edubridge.entity.User;
import com.edubridge.repository.StudentProfileRepository;
import com.edubridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StudentService {

    @Autowired
    private StudentProfileRepository studentProfileRepository;

    @Autowired
    private UserRepository userRepository;

    public StudentProfileDTO getStudentProfile(Long userId) {
        StudentProfile profile = studentProfileRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new RuntimeException("User not found!"));
                    StudentProfile newProfile = new StudentProfile(user, "Computer Science", "3rd Year", "", "");
                    return studentProfileRepository.save(newProfile);
                });
        return new StudentProfileDTO(profile);
    }

    public StudentProfileDTO updateStudentProfile(Long userId, StudentProfileDTO dto) {
        StudentProfile profile = studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student profile not found!"));

        if (dto.getUser() != null && dto.getUser().getName() != null) {
            User user = profile.getUser();
            user.setName(dto.getUser().getName());
            userRepository.save(user);
        }

        profile.setDepartment(dto.getDepartment());
        profile.setYearOfStudy(dto.getYearOfStudy());
        profile.setBio(dto.getBio());
        profile.setInterests(dto.getInterests());

        return new StudentProfileDTO(studentProfileRepository.save(profile));
    }
}
