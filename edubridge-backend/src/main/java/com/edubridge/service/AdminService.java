package com.edubridge.service;

import com.edubridge.dto.AdminStatsDTO;
import com.edubridge.entity.RequestStatus;
import com.edubridge.entity.Role;
import com.edubridge.repository.MentorshipRequestRepository;
import com.edubridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MentorshipRequestRepository requestRepository;

    public AdminStatsDTO getDashboardStats() {
        long totalStudents = userRepository.countByRole(Role.STUDENT);
        long totalMentors = userRepository.countByRole(Role.MENTOR);
        long totalRequests = requestRepository.count();
        long pendingRequests = requestRepository.countByStatus(RequestStatus.PENDING);
        long acceptedRequests = requestRepository.countByStatus(RequestStatus.ACCEPTED);

        return new AdminStatsDTO(totalStudents, totalMentors, totalRequests, pendingRequests, acceptedRequests);
    }
}
