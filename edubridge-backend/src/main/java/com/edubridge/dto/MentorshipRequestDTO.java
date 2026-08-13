package com.edubridge.dto;

import com.edubridge.entity.MentorshipRequest;
import com.edubridge.entity.RequestStatus;

import java.time.LocalDateTime;

public class MentorshipRequestDTO {
    private Long id;
    private UserDTO student;
    private UserDTO mentor;
    private RequestStatus status;
    private String note;
    private LocalDateTime createdAt;

    public MentorshipRequestDTO() {
    }

    public MentorshipRequestDTO(MentorshipRequest request) {
        this.id = request.getId();
        if (request.getStudent() != null) {
            this.student = new UserDTO(request.getStudent());
        }
        if (request.getMentor() != null) {
            this.mentor = new UserDTO(request.getMentor());
        }
        this.status = request.getStatus();
        this.note = request.getNote();
        this.createdAt = request.getCreatedAt();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public UserDTO getStudent() {
        return student;
    }

    public void setStudent(UserDTO student) {
        this.student = student;
    }

    public UserDTO getMentor() {
        return mentor;
    }

    public void setMentor(UserDTO mentor) {
        this.mentor = mentor;
    }

    public RequestStatus getStatus() {
        return status;
    }

    public void setStatus(RequestStatus status) {
        this.status = status;
    }

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
