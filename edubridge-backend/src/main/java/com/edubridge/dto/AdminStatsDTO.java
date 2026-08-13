package com.edubridge.dto;

public class AdminStatsDTO {
    private long totalStudents;
    private long totalMentors;
    private long totalRequests;
    private long pendingRequests;
    private long acceptedRequests;

    public AdminStatsDTO() {
    }

    public AdminStatsDTO(long totalStudents, long totalMentors, long totalRequests, long pendingRequests, long acceptedRequests) {
        this.totalStudents = totalStudents;
        this.totalMentors = totalMentors;
        this.totalRequests = totalRequests;
        this.pendingRequests = pendingRequests;
        this.acceptedRequests = acceptedRequests;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalMentors() {
        return totalMentors;
    }

    public void setTotalMentors(long totalMentors) {
        this.totalMentors = totalMentors;
    }

    public long getTotalRequests() {
        return totalRequests;
    }

    public void setTotalRequests(long totalRequests) {
        this.totalRequests = totalRequests;
    }

    public long getPendingRequests() {
        return pendingRequests;
    }

    public void setPendingRequests(long pendingRequests) {
        this.pendingRequests = pendingRequests;
    }

    public long getAcceptedRequests() {
        return acceptedRequests;
    }

    public void setAcceptedRequests(long acceptedRequests) {
        this.acceptedRequests = acceptedRequests;
    }
}
