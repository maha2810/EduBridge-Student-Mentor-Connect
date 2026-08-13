package com.edubridge.service;

import com.edubridge.dto.MessageDTO;
import com.edubridge.dto.UserDTO;
import com.edubridge.entity.Message;
import com.edubridge.entity.User;
import com.edubridge.repository.MessageRepository;
import com.edubridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MessageService {

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;

    public MessageDTO sendMessage(Long senderId, Long receiverId, String content) {
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender user not found!"));
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("Receiver user not found!"));

        if (content == null || content.trim().isEmpty()) {
            throw new RuntimeException("Message content cannot be empty!");
        }

        Message message = new Message(sender, receiver, content.trim());
        return new MessageDTO(messageRepository.save(message));
    }

    public List<MessageDTO> getConversation(Long user1Id, Long user2Id) {
        return messageRepository.findConversation(user1Id, user2Id).stream()
                .map(MessageDTO::new)
                .collect(Collectors.toList());
    }

    public List<UserDTO> getRecentContacts(Long userId) {
        List<Long> contactIds = messageRepository.findRecentContactUserIds(userId);
        List<User> users = userRepository.findAllById(contactIds);
        return users.stream().map(UserDTO::new).collect(Collectors.toList());
    }
}
