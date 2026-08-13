package com.edubridge.repository;

import com.edubridge.entity.MentorProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MentorProfileRepository extends JpaRepository<MentorProfile, Long> {
    Optional<MentorProfile> findByUserId(Long userId);

    @Query("SELECT m FROM MentorProfile m WHERE " +
           "LOWER(m.user.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.expertise) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.jobTitle) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.company) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<MentorProfile> searchMentors(@Param("keyword") String keyword);
}
