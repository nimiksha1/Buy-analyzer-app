package com.examly.springapp.Entity;

import javax.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name="Notifications")
@Data
public class Notification {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int notificationId;

    @Column(name="UserId")
    private int userId;

    @Column(name="Message")
    private String message;

    @Column(name="Type")
    private String type;

    @Column(name="BugId")
    private Integer bugId;

    @Column(name="CreatedAt")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name="IsRead")
    private boolean isRead = false;

    @Column(name="ReadAt")
    private LocalDateTime readAt;
    
    // Explicit setters to ensure they exist
    public void setUserId(int userId) {
        this.userId = userId;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public void setType(String type) {
        this.type = type;
    }
    
    public void setBugId(Integer bugId) {
        this.bugId = bugId;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public void setIsRead(boolean isRead) {
        this.isRead = isRead;
    }
    
    public void setReadAt(LocalDateTime readAt) {
        this.readAt = readAt;
    }
}
