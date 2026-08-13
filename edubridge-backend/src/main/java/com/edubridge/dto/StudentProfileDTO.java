package com.edubridge.dto;

import com.edubridge.entity.StudentProfile;

public class StudentProfileDTO {
    private Long id;
    private UserDTO user;
    private String department;
    private String yearOfStudy;
    private String bio;
    private String interests;

    public StudentProfileDTO() {
    }

    public StudentProfileDTO(StudentProfile profile) {
        this.id = profile.getId();
        if (profile.getUser() != null) {
            this.user = new UserDTO(profile.getUser());
        }
        this.department = profile.getDepartment();
        this.yearOfStudy = profile.getYearOfStudy();
        this.bio = profile.getBio();
        this.interests = profile.getInterests();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public UserDTO getUser() {
        return user;
    }

    public void setUser(UserDTO user) {
        this.user = user;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getYearOfStudy() {
        return yearOfStudy;
    }

    public void setYearOfStudy(String yearOfStudy) {
        this.yearOfStudy = yearOfStudy;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getInterests() {
        return interests;
    }

    public void setInterests(String interests) {
        this.interests = interests;
    }
}
