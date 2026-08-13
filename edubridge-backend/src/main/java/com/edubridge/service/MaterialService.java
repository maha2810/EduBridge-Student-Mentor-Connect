package com.edubridge.service;

import com.edubridge.dto.MaterialAccessRequestDTO;
import com.edubridge.dto.MaterialDTO;
import com.edubridge.entity.*;
import com.edubridge.repository.MaterialAccessRequestRepository;
import com.edubridge.repository.MaterialRepository;
import com.edubridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class MaterialService {

    @Autowired
    private MaterialRepository materialRepository;

    @Autowired
    private MaterialAccessRequestRepository accessRequestRepository;

    @Autowired
    private UserRepository userRepository;

    @Value("${app.upload.dir:uploads}")
    private String uploadDir;

    // ── MENTOR: Upload a new material ──────────────────────────────────────────
    public MaterialDTO uploadMaterial(Long mentorId, String title, String description,
                                      MultipartFile file) throws IOException {
        User mentor = userRepository.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found!"));

        if (mentor.getRole() != Role.MENTOR) {
            throw new RuntimeException("Only mentors can upload materials.");
        }

        // Ensure uploads directory exists
        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(uploadPath);

        // Generate unique file name to avoid collisions
        String originalName = file.getOriginalFilename();
        String extension = "";
        if (originalName != null && originalName.contains(".")) {
            extension = originalName.substring(originalName.lastIndexOf("."));
        }
        String storedName = UUID.randomUUID().toString() + extension;
        Path filePath = uploadPath.resolve(storedName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        Material material = new Material(
                mentor,
                title,
                description,
                originalName,
                file.getContentType(),
                storedName   // store only the filename, not full path
        );

        return new MaterialDTO(materialRepository.save(material));
    }

    // ── MENTOR: Get their own materials ───────────────────────────────────────
    public List<MaterialDTO> getMentorMaterials(Long mentorId) {
        return materialRepository.findByMentorIdOrderByUploadedAtDesc(mentorId)
                .stream()
                .map(MaterialDTO::new)
                .collect(Collectors.toList());
    }

    // ── MENTOR: Delete their own material ─────────────────────────────────────
    public void deleteMaterial(Long materialId, Long mentorId) throws IOException {
        Material material = materialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Material not found!"));

        if (!material.getMentor().getId().equals(mentorId)) {
            throw new RuntimeException("You can only delete your own materials.");
        }

        // Delete physical file
        Path filePath = Paths.get(uploadDir).toAbsolutePath()
                .normalize().resolve(material.getFilePath());
        Files.deleteIfExists(filePath);

        // Delete all access requests for this material first
        List<MaterialAccessRequest> requests = accessRequestRepository.findByMaterialId(materialId);
        accessRequestRepository.deleteAll(requests);

        materialRepository.deleteById(materialId);
    }

    // ── STUDENT: Get all materials with their personal access status ──────────
    public List<MaterialDTO> getAllMaterialsForStudent(Long studentId) {
        List<Material> all = materialRepository.findAll();
        List<MaterialAccessRequest> myRequests = accessRequestRepository.findByStudentId(studentId);

        return all.stream().map(m -> {
            MaterialDTO dto = new MaterialDTO(m);
            // Check if this student has any access request for this material
            myRequests.stream()
                    .filter(r -> r.getMaterial().getId().equals(m.getId()))
                    .findFirst()
                    .ifPresentOrElse(
                            r -> dto.setAccessStatus(r.getStatus().name()),
                            () -> dto.setAccessStatus("LOCKED")
                    );
            return dto;
        }).collect(Collectors.toList());
    }

    // ── STUDENT: Request access to a material ─────────────────────────────────
    public MaterialAccessRequestDTO requestAccess(Long studentId, Long materialId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found!"));
        Material material = materialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Material not found!"));

        if (student.getRole() != Role.STUDENT) {
            throw new RuntimeException("Only students can request access.");
        }

        // Prevent duplicate requests
        if (accessRequestRepository.existsByMaterialIdAndStudentId(materialId, studentId)) {
            throw new RuntimeException("You have already requested access to this material.");
        }

        MaterialAccessRequest req = new MaterialAccessRequest(material, student);
        return new MaterialAccessRequestDTO(accessRequestRepository.save(req));
    }

    // ── MENTOR: View access requests for their materials ──────────────────────
    public List<MaterialAccessRequestDTO> getAccessRequestsForMentor(Long mentorId) {
        return accessRequestRepository.findByMaterial_MentorId(mentorId)
                .stream()
                .map(MaterialAccessRequestDTO::new)
                .collect(Collectors.toList());
    }

    // ── MENTOR: Approve/Reject an access request ──────────────────────────────
    public MaterialAccessRequestDTO updateAccessStatus(Long requestId, Long mentorId, AccessStatus newStatus) {
        MaterialAccessRequest req = accessRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Access request not found!"));

        // Only the mentor who owns this material can approve/reject
        if (!req.getMaterial().getMentor().getId().equals(mentorId)) {
            throw new RuntimeException("Only the material's mentor can approve or reject access.");
        }

        req.setStatus(newStatus);
        return new MaterialAccessRequestDTO(accessRequestRepository.save(req));
    }

    // ── STUDENT or MENTOR: Download / serve file ──────────────────────────────
    public Resource getFileAsResource(Long materialId, Long userId) throws MalformedURLException {
        Material material = materialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Material not found!"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        // Mentor can always access their own material
        if (user.getRole() == Role.MENTOR) {
            if (!material.getMentor().getId().equals(userId)) {
                throw new RuntimeException("Access denied.");
            }
        } else if (user.getRole() == Role.STUDENT) {
            // Student must have APPROVED access
            Optional<MaterialAccessRequest> accessReq =
                    accessRequestRepository.findByMaterialIdAndStudentId(materialId, userId);
            if (accessReq.isEmpty() || accessReq.get().getStatus() != AccessStatus.APPROVED) {
                throw new RuntimeException("Access not approved. Please request access first.");
            }
        } else {
            throw new RuntimeException("Access denied.");
        }

        Path filePath = Paths.get(uploadDir).toAbsolutePath()
                .normalize().resolve(material.getFilePath());
        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists()) {
            throw new RuntimeException("File not found on server.");
        }

        return resource;
    }

    // Get material info (for filename in download response)
    public Material getMaterialById(Long materialId) {
        return materialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Material not found!"));
    }
}
