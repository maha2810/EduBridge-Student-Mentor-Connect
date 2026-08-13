package com.edubridge.dto;

import com.edubridge.entity.Message;

import java.time.LocalDateTime;

public class MessageDTO {
    private Long id;
    private UserDTO sender;
    private UserDTO receiver;
    private String content;
    private LocalDateTime timestamp;

    public MessageDTO() {
    }

    public MessageDTO(Message message) {
        this.id = message.getId();
        if (message.getSender() != null) {
            this.sender = new UserDTO(message.getSender());
        }
        if (message.getReceiver() != null) {
            this.receiver = new UserDTO(message.getReceiver());
        }
        this.content = message.getContent();
        this.timestamp = message.getTimestamp();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public UserDTO getSender() {
        return sender;
    }

    public void setSender(UserDTO sender) {
        this.sender = sender;
    }

    public UserDTO getReceiver() {
        return receiver;
    }

    public void setReceiver(UserDTO receiver) {
        this.receiver = receiver;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
