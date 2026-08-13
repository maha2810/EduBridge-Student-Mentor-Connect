package com.edubridge.controller;

import com.edubridge.dto.MaterialAccessRequestDTO;
import com.edubridge.dto.MaterialDTO;
import com.edubridge.entity.AccessStatus;
import com.edubridge.entity.Material;
import com.edubridge.service.MaterialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/materials")
public class MaterialController {

    @Autowired
    private MaterialService materialService;

    // ── MENTOR: Upload material (multipart form data) ─────────────────────────
    @PostMapping("/upload")
    public ResponseEntity<?> uploadMaterial(
            @RequestParam("mentorId") Long mentorId,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("file") MultipartFile file) {
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Please select a file to upload."));
            }
            MaterialDTO dto = materialService.uploadMaterial(mentorId, title, description, file);
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // ── MENTOR: Get own uploaded materials ────────────────────────────────────
    @GetMapping("/mentor/{mentorId}")
    public ResponseEntity<List<MaterialDTO>> getMentorMaterials(@PathVariable Long mentorId) {
        return ResponseEntity.ok(materialService.getMentorMaterials(mentorId));
    }

    // ── MENTOR: Delete own material ───────────────────────────────────────────
    @DeleteMapping("/{materialId}")
    public ResponseEntity<?> deleteMaterial(
            @PathVariable Long materialId,
            @RequestParam Long mentorId) {
        try {
            materialService.deleteMaterial(materialId, mentorId);
            return ResponseEntity.ok(Map.of("message", "Material deleted successfully."));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // ── STUDENT: Browse all materials with personal access status ────────────
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<MaterialDTO>> getAllMaterialsForStudent(
            @PathVariable Long studentId) {
        return ResponseEntity.ok(materialService.getAllMaterialsForStudent(studentId));
    }

    // ── STUDENT: Request access to a material ─────────────────────────────────
    @PostMapping("/access/request")
    public ResponseEntity<?> requestAccess(@RequestBody Map<String, Long> body) {
        try {
            Long studentId = body.get("studentId");
            Long materialId = body.get("materialId");
            MaterialAccessRequestDTO dto = materialService.requestAccess(studentId, materialId);
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // ── MENTOR: View access requests for their materials ──────────────────────
    @GetMapping("/access/mentor/{mentorId}")
    public ResponseEntity<List<MaterialAccessRequestDTO>> getAccessRequestsForMentor(
            @PathVariable Long mentorId) {
        return ResponseEntity.ok(materialService.getAccessRequestsForMentor(mentorId));
    }

    // ── MENTOR: Approve an access request ─────────────────────────────────────
    @PutMapping("/access/{requestId}/approve")
    public ResponseEntity<?> approveAccess(
            @PathVariable Long requestId,
            @RequestParam Long mentorId) {
        try {
            MaterialAccessRequestDTO dto =
                    materialService.updateAccessStatus(requestId, mentorId, AccessStatus.APPROVED);
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // ── MENTOR: Reject an access request ──────────────────────────────────────
    @PutMapping("/access/{requestId}/reject")
    public ResponseEntity<?> rejectAccess(
            @PathVariable Long requestId,
            @RequestParam Long mentorId) {
        try {
            MaterialAccessRequestDTO dto =
                    materialService.updateAccessStatus(requestId, mentorId, AccessStatus.REJECTED);
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // ── STUDENT / MENTOR: Download or view file (access-controlled) ──────────
    @GetMapping("/{materialId}/download")
    public ResponseEntity<?> downloadFile(
            @PathVariable Long materialId,
            @RequestParam Long userId) {
        try {
            Resource resource = materialService.getFileAsResource(materialId, userId);
            Material material = materialService.getMaterialById(materialId);

            String contentType = material.getFileType();
            if (contentType == null || contentType.isBlank()) {
                contentType = "application/octet-stream";
            }

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"" + material.getFileName() + "\"")
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
}
