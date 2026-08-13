package com.edubridge.dto;

import com.edubridge.entity.Material;

import java.time.LocalDateTime;

public class MaterialDTO {
    private Long id;
    private UserDTO mentor;
    private String title;
    private String description;
    private String fileName;
    private String fileType;
    private LocalDateTime uploadedAt;

    // Extra field for student view - their access status for this material
    private String accessStatus; // LOCKED / PENDING / APPROVED / REJECTED

    public MaterialDTO() {
    }

    public MaterialDTO(Material m) {
        this.id = m.getId();
        if (m.getMentor() != null) {
            this.mentor = new UserDTO(m.getMentor());
        }
        this.title = m.getTitle();
        this.description = m.getDescription();
        this.fileName = m.getFileName();
        this.fileType = m.getFileType();
        this.uploadedAt = m.getUploadedAt();
        this.accessStatus = "LOCKED"; // default
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public UserDTO getMentor() { return mentor; }
    public void setMentor(UserDTO mentor) { this.mentor = mentor; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public String getFileType() { return fileType; }
    public void setFileType(String fileType) { this.fileType = fileType; }

    public LocalDateTime getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }

    public String getAccessStatus() { return accessStatus; }
    public void setAccessStatus(String accessStatus) { this.accessStatus = accessStatus; }
}
