package com.edubridge.service;

import com.edubridge.dto.MentorProfileDTO;
import com.edubridge.entity.MentorProfile;
import com.edubridge.entity.User;
import com.edubridge.entity.UserStatus;
import com.edubridge.repository.MentorProfileRepository;
import com.edubridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MentorService {

    @Autowired
    private MentorProfileRepository mentorProfileRepository;

    @Autowired
    private UserRepository userRepository;

    public List<MentorProfileDTO> getAllMentors(String keyword) {
        List<MentorProfile> mentors;
        if (keyword != null && !keyword.trim().isEmpty()) {
            mentors = mentorProfileRepository.searchMentors(keyword.trim());
        } else {
            mentors = mentorProfileRepository.findAll();
        }

        return mentors.stream()
                .filter(m -> m.getUser() != null && m.getUser().getStatus() == UserStatus.ACTIVE)
                .map(MentorProfileDTO::new)
                .collect(Collectors.toList());
    }

    public MentorProfileDTO getMentorProfileByUserId(Long userId) {
        MentorProfile profile = mentorProfileRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new RuntimeException("Mentor user not found!"));
                    MentorProfile newProfile = new MentorProfile(user, "Software Engineer", "Tech Industry", 3, "General Engineering", "Experienced mentor.", "Flexible");
                    return mentorProfileRepository.save(newProfile);
                });
        return new MentorProfileDTO(profile);
    }

    public MentorProfileDTO updateMentorProfile(Long userId, MentorProfileDTO dto) {
        MentorProfile profile = mentorProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Mentor profile not found!"));

        if (dto.getUser() != null && dto.getUser().getName() != null) {
            User user = profile.getUser();
            user.setName(dto.getUser().getName());
            userRepository.save(user);
        }

        profile.setJobTitle(dto.getJobTitle());
        profile.setCompany(dto.getCompany());
        profile.setYearsOfExperience(dto.getYearsOfExperience());
        profile.setExpertise(dto.getExpertise());
        profile.setBio(dto.getBio());
        profile.setAvailableSlots(dto.getAvailableSlots());

        return new MentorProfileDTO(mentorProfileRepository.save(profile));
    }
}
