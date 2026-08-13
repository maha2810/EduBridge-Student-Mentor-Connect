package com.edubridge.service;

import com.edubridge.dto.MentorshipRequestDTO;
import com.edubridge.dto.UserDTO;
import com.edubridge.entity.MentorshipRequest;
import com.edubridge.entity.RequestStatus;
import com.edubridge.entity.Role;
import com.edubridge.entity.User;
import com.edubridge.repository.MentorshipRequestRepository;
import com.edubridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RequestService {

    @Autowired
    private MentorshipRequestRepository requestRepository;

    @Autowired
    private UserRepository userRepository;

    public MentorshipRequestDTO createRequest(Long studentId, Long mentorId, String note) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found!"));
        User mentor = userRepository.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found!"));

        if (student.getRole() != Role.STUDENT) {
            throw new RuntimeException("User sending request must be a Student!");
        }

        if (mentor.getRole() != Role.MENTOR) {
            throw new RuntimeException("Target user must be a Mentor!");
        }

        // Check if there is already a pending or accepted request
        boolean existsPending = requestRepository.existsByStudentIdAndMentorIdAndStatus(studentId, mentorId, RequestStatus.PENDING);
        if (existsPending) {
            throw new RuntimeException("You already have a pending mentorship request to this mentor.");
        }

        boolean existsAccepted = requestRepository.existsByStudentIdAndMentorIdAndStatus(studentId, mentorId, RequestStatus.ACCEPTED);
        if (existsAccepted) {
            throw new RuntimeException("You are already connected with this mentor.");
        }

        MentorshipRequest request = new MentorshipRequest(student, mentor, note);
        return new MentorshipRequestDTO(requestRepository.save(request));
    }

    public List<MentorshipRequestDTO> getRequestsByStudent(Long studentId) {
        return requestRepository.findByStudentId(studentId).stream()
                .map(MentorshipRequestDTO::new)
                .collect(Collectors.toList());
    }

    public List<MentorshipRequestDTO> getRequestsByMentor(Long mentorId) {
        return requestRepository.findByMentorId(mentorId).stream()
                .map(MentorshipRequestDTO::new)
                .collect(Collectors.toList());
    }

    public MentorshipRequestDTO updateRequestStatus(Long requestId, RequestStatus newStatus) {
        MentorshipRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Mentorship request not found!"));

        request.setStatus(newStatus);
        return new MentorshipRequestDTO(requestRepository.save(request));
    }

    public List<UserDTO> getConnectedUsers(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        List<User> connected = new ArrayList<>();
        if (user.getRole() == Role.STUDENT) {
            List<MentorshipRequest> accepted = requestRepository.findByStudentIdAndStatus(userId, RequestStatus.ACCEPTED);
            for (MentorshipRequest req : accepted) {
                connected.add(req.getMentor());
            }
        } else if (user.getRole() == Role.MENTOR) {
            List<MentorshipRequest> accepted = requestRepository.findByMentorIdAndStatus(userId, RequestStatus.ACCEPTED);
            for (MentorshipRequest req : accepted) {
                connected.add(req.getStudent());
            }
        }

        return connected.stream().map(UserDTO::new).collect(Collectors.toList());
    }

    public List<MentorshipRequestDTO> getAllRequests() {
        return requestRepository.findAll().stream()
                .map(MentorshipRequestDTO::new)
                .collect(Collectors.toList());
    }
}
