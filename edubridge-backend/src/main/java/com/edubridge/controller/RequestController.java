package com.edubridge.controller;

import com.edubridge.dto.MentorshipRequestDTO;
import com.edubridge.dto.UserDTO;
import com.edubridge.entity.RequestStatus;
import com.edubridge.service.RequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/requests")
public class RequestController {

    @Autowired
    private RequestService requestService;

    @PostMapping
    public ResponseEntity<?> createRequest(@RequestBody Map<String, Object> body) {
        try {
            Long studentId = Long.valueOf(body.get("studentId").toString());
            Long mentorId = Long.valueOf(body.get("mentorId").toString());
            String note = body.get("note") != null ? body.get("note").toString() : "";

            MentorshipRequestDTO dto = requestService.createRequest(studentId, mentorId, note);
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<MentorshipRequestDTO>> getRequestsByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(requestService.getRequestsByStudent(studentId));
    }

    @GetMapping("/mentor/{mentorId}")
    public ResponseEntity<List<MentorshipRequestDTO>> getRequestsByMentor(@PathVariable Long mentorId) {
        return ResponseEntity.ok(requestService.getRequestsByMentor(mentorId));
    }

    @PutMapping("/{requestId}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long requestId, @RequestBody Map<String, String> body) {
        try {
            String statusStr = body.get("status");
            RequestStatus status = RequestStatus.valueOf(statusStr.toUpperCase());
            MentorshipRequestDTO updated = requestService.updateRequestStatus(requestId, status);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/connected/{userId}")
    public ResponseEntity<List<UserDTO>> getConnectedUsers(@PathVariable Long userId) {
        return ResponseEntity.ok(requestService.getConnectedUsers(userId));
    }

    @GetMapping("/all")
    public ResponseEntity<List<MentorshipRequestDTO>> getAllRequests() {
        return ResponseEntity.ok(requestService.getAllRequests());
    }
}
