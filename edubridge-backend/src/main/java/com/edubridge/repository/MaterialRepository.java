package com.edubridge.repository;

import com.edubridge.entity.Material;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MaterialRepository extends JpaRepository<Material, Long> {
    List<Material> findByMentorId(Long mentorId);
    List<Material> findByMentorIdOrderByUploadedAtDesc(Long mentorId);
}
