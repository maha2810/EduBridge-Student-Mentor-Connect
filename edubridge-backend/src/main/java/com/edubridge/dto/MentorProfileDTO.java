package com.edubridge.dto;

import com.edubridge.entity.MentorProfile;

public class MentorProfileDTO {
    private Long id;
    private UserDTO user;
    private String jobTitle;
    private String company;
    private Integer yearsOfExperience;
    private String expertise;
    private String bio;
    private String availableSlots;

    public MentorProfileDTO() {
    }

    public MentorProfileDTO(MentorProfile profile) {
        this.id = profile.getId();
        if (profile.getUser() != null) {
            this.user = new UserDTO(profile.getUser());
        }
        this.jobTitle = profile.getJobTitle();
        this.company = profile.getCompany();
        this.yearsOfExperience = profile.getYearsOfExperience();
        this.expertise = profile.getExpertise();
        this.bio = profile.getBio();
        this.availableSlots = profile.getAvailableSlots();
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

    public String getJobTitle() {
        return jobTitle;
    }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public Integer getYearsOfExperience() {
        return yearsOfExperience;
    }

    public void setYearsOfExperience(Integer yearsOfExperience) {
        this.yearsOfExperience = yearsOfExperience;
    }

    public String getExpertise() {
        return expertise;
    }

    public void setExpertise(String expertise) {
        this.expertise = expertise;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getAvailableSlots() {
        return availableSlots;
    }

    public void setAvailableSlots(String availableSlots) {
        this.availableSlots = availableSlots;
    }
}
