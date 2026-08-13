package com.edubridge.controller;

import com.edubridge.dto.MessageDTO;
import com.edubridge.dto.UserDTO;
import com.edubridge.service.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    @Autowired
    private MessageService messageService;

    @PostMapping
    public ResponseEntity<?> sendMessage(@RequestBody Map<String, Object> body) {
        try {
            Long senderId = Long.valueOf(body.get("senderId").toString());
            Long receiverId = Long.valueOf(body.get("receiverId").toString());
            String content = body.get("content").toString();

            MessageDTO dto = messageService.sendMessage(senderId, receiverId, content);
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/conversation")
    public ResponseEntity<List<MessageDTO>> getConversation(@RequestParam Long user1, @RequestParam Long user2) {
        return ResponseEntity.ok(messageService.getConversation(user1, user2));
    }

    @GetMapping("/contacts/{userId}")
    public ResponseEntity<List<UserDTO>> getContacts(@PathVariable Long userId) {
        return ResponseEntity.ok(messageService.getRecentContacts(userId));
    }
}
