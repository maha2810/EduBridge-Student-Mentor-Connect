package com.edubridge.repository;

import com.edubridge.entity.MaterialAccessRequest;
import com.edubridge.entity.AccessStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MaterialAccessRequestRepository extends JpaRepository<MaterialAccessRequest, Long> {

    // Check if student already requested access to a material
    boolean existsByMaterialIdAndStudentId(Long materialId, Long studentId);

    // Find specific access request for a student + material
    Optional<MaterialAccessRequest> findByMaterialIdAndStudentId(Long materialId, Long studentId);

    // All access requests for a student
    List<MaterialAccessRequest> findByStudentId(Long studentId);

    // All access requests for all materials owned by a mentor
    List<MaterialAccessRequest> findByMaterial_MentorId(Long mentorId);

    // Access requests for a specific material
    List<MaterialAccessRequest> findByMaterialId(Long materialId);
}
