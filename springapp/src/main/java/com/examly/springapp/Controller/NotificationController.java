package com.examly.springapp.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.Entity.Notification;
import com.examly.springapp.Service.NotificationService;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:3000")
public class NotificationController {
    
    @Autowired
    private NotificationService service;
    
    @GetMapping("/user/{userId}")
    public List<Notification> getUserNotifications(@PathVariable int userId) {
        return service.getUserNotifications(userId);
    }
    
    @GetMapping("/user/{userId}/unread")
    public List<Notification> getUnreadNotifications(@PathVariable int userId) {
        return service.getUnreadNotifications(userId);
    }
    
    @PutMapping("/{id}/read")
    public String markAsRead(@PathVariable int id) {
        service.markAsRead(id);
        return "Notification marked as read";
    }
    
    @PutMapping("/user/{userId}/read-all")
    public String markAllAsRead(@PathVariable int userId) {
        service.markAllAsRead(userId);
        return "All notifications marked as read";
    }
}
 