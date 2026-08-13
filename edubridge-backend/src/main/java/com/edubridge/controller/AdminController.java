package com.edubridge.controller;

import com.edubridge.dto.AdminStatsDTO;
import com.edubridge.dto.MentorshipRequestDTO;
import com.edubridge.dto.UserDTO;
import com.edubridge.entity.UserStatus;
import com.edubridge.service.AdminService;
import com.edubridge.service.RequestService;
import com.edubridge.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private UserService userService;

    @Autowired
    private RequestService requestService;

    @GetMapping("/stats")
    public ResponseEntity<AdminStatsDTO> getStats() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping("/users/{userId}/status")
    public ResponseEntity<?> updateUserStatus(@PathVariable Long userId, @RequestParam String status) {
        try {
            UserStatus userStatus = UserStatus.valueOf(status.toUpperCase());
            UserDTO updated = userService.updateUserStatus(userId, userStatus);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/requests")
    public ResponseEntity<List<MentorshipRequestDTO>> getAllRequests() {
        return ResponseEntity.ok(requestService.getAllRequests());
    }
}
