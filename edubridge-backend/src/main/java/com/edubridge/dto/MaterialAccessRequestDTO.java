package com.edubridge.dto;

import com.edubridge.entity.MaterialAccessRequest;
import com.edubridge.entity.AccessStatus;

import java.time.LocalDateTime;

public class MaterialAccessRequestDTO {
    private Long id;
    private MaterialDTO material;
    private UserDTO student;
    private AccessStatus status;
    private LocalDateTime requestedAt;

    public MaterialAccessRequestDTO() {
    }

    public MaterialAccessRequestDTO(MaterialAccessRequest req) {
        this.id = req.getId();
        if (req.getMaterial() != null) {
            this.material = new MaterialDTO(req.getMaterial());
        }
        if (req.getStudent() != null) {
            this.student = new UserDTO(req.getStudent());
        }
        this.status = req.getStatus();
        this.requestedAt = req.getRequestedAt();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public MaterialDTO getMaterial() { return material; }
    public void setMaterial(MaterialDTO material) { this.material = material; }

    public UserDTO getStudent() { return student; }
    public void setStudent(UserDTO student) { this.student = student; }

    public AccessStatus getStatus() { return status; }
    public void setStatus(AccessStatus status) { this.status = status; }

    public LocalDateTime getRequestedAt() { return requestedAt; }
    public void setRequestedAt(LocalDateTime requestedAt) { this.requestedAt = requestedAt; }
}
