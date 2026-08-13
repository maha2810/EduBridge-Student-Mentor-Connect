package com.edubridge.controller;

import com.edubridge.dto.MentorProfileDTO;
import com.edubridge.service.MentorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/mentors")
public class MentorController {

    @Autowired
    private MentorService mentorService;

    @GetMapping
    public ResponseEntity<List<MentorProfileDTO>> getAllMentors(@RequestParam(required = false) String keyword) {
        List<MentorProfileDTO> mentors = mentorService.getAllMentors(keyword);
        return ResponseEntity.ok(mentors);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getMentorByUserId(@PathVariable Long userId) {
        try {
            MentorProfileDTO mentor = mentorService.getMentorProfileByUserId(userId);
            return ResponseEntity.ok(mentor);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/{userId}/profile")
    public ResponseEntity<?> updateMentorProfile(@PathVariable Long userId, @RequestBody MentorProfileDTO dto) {
        try {
            MentorProfileDTO updated = mentorService.updateMentorProfile(userId, dto);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}
