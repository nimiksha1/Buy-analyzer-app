package com.examly.springapp.Service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.Entity.Notification;
import com.examly.springapp.Entity.Role;
import com.examly.springapp.Entity.User;
import com.examly.springapp.Repository.NotificationRepo;
import com.examly.springapp.Repository.userRepo;

@Service
public class NotificationService {
    
    @Autowired
    private NotificationRepo repo;
    
    @Autowired
    private userRepo userRepository;

    public void createBugNotification(int bugId, String bugTitle, String reporter) {
        List<User> admins = userRepository.findByRole(Role.ADMIN);
        
        String message = "New bug created: #" + bugId + " - " + bugTitle + " by " + reporter;
        
        for (User admin : admins) {
            createNotification(admin.getUserid(), message, "BUG_CREATED", bugId);
        }
    }
    
    public void bugAssignedNotification(int bugId, String bugTitle, int developerId) {
        String message = "Bug assigned to you: #" + bugId + " - " + bugTitle;
        createNotification(developerId, message, "BUG_ASSIGNED", bugId);
    }
    
    public void bugResolvedNotification(int bugId, String bugTitle, String reporter) {
        User tester = userRepository.findByUsername(reporter).orElse(null);
        if (tester != null) {
            String message = "Bug resolved: #" + bugId + " - " + bugTitle;
            createNotification(tester.getUserid(), message, "BUG_RESOLVED", bugId);
        }
    }
    
    public void bugClosedNotification(int bugId, String bugTitle) {
        List<User> admins = userRepository.findByRole(Role.ADMIN);
        
        String message = "Bug closed: #" + bugId + " - " + bugTitle;
        
        for (User admin : admins) {
            createNotification(admin.getUserid(), message, "BUG_CLOSED", bugId);
        }
    }
    
    private void createNotification(int userId, String message, String type, Integer bugId) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setMessage(message);
        notification.setType(type);
        notification.setBugId(bugId);
        notification.setCreatedAt(LocalDateTime.now());
        repo.save(notification);
    }
    
    public List<Notification> getUserNotifications(int userId) {
        return repo.findByUserIdOrderByCreatedAtDesc(userId);
    }
    
    public List<Notification> getUnreadNotifications(int userId) {
        return repo.findByUserIdAndIsReadFalseOrderByCreatedAtDesc(userId);
    }
    
    public void markAsRead(int notificationId) {
        Notification notification = repo.findById(notificationId).orElse(null);
        if (notification != null) {
            notification.setIsRead(true);
            notification.setReadAt(LocalDateTime.now());
            repo.save(notification);
        }
    }
    
    public void markAllAsRead(int userId) {
        List<Notification> unread = getUnreadNotifications(userId);
        for (Notification n : unread) {
            n.setIsRead(true);
            n.setReadAt(LocalDateTime.now());
        }
        repo.saveAll(unread);
    }
}
