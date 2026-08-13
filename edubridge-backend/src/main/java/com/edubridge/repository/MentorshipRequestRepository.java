package com.edubridge.repository;

import com.edubridge.entity.MentorshipRequest;
import com.edubridge.entity.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MentorshipRequestRepository extends JpaRepository<MentorshipRequest, Long> {
    List<MentorshipRequest> findByStudentId(Long studentId);
    List<MentorshipRequest> findByMentorId(Long mentorId);
    List<MentorshipRequest> findByStudentIdAndStatus(Long studentId, RequestStatus status);
    List<MentorshipRequest> findByMentorIdAndStatus(Long mentorId, RequestStatus status);
    boolean existsByStudentIdAndMentorIdAndStatus(Long studentId, Long mentorId, RequestStatus status);
    long countByStatus(RequestStatus status);
}
