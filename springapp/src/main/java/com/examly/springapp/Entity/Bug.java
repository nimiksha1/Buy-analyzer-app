package com.examly.springapp.Entity;

import java.time.LocalDateTime;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

import lombok.Data;

@Entity
@Table(name="bugs")
@Data
public class Bug {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int bugId;

    @Column(name="title", nullable = false)
    private String title;

    @Column(name="description", nullable = false, length = 1000)
    private String description;

    @Column(name="status", nullable = false)
    private String status = "Open";

    @Column(name="priority", nullable = false)
    private String priority;

    @Column(name="reporter", nullable = true)
    private String reporter;

    @Column(name="created_date", updatable = false)
    private LocalDateTime createdDate = LocalDateTime.now();

    // Optional associations - made truly optional
    @ManyToOne(optional = true)
    @JoinColumn(name="userid", nullable = true, insertable = false, updatable = false)
    private User reporterUser;

    @ManyToOne(optional = true)
    @JoinColumn(name="project_id", nullable = true, insertable = false, updatable = false)
    private Project project;

    // Simple foreign key fields for manual management
    @Column(name="userid", nullable = true)
    private Integer userId;

    @Column(name="project_id", nullable = true)
    private Integer projectId;

    @Column(name="assigned_to", nullable = true)
    private Integer assignedTo;

    // Explicit getters and setters
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    
    public LocalDateTime getCreatedDate() { return createdDate; }
    public void setCreatedDate(LocalDateTime createdDate) { this.createdDate = createdDate; }
    
    public Integer getAssignedTo() { return assignedTo; }
    public void setAssignedTo(Integer assignedTo) { this.assignedTo = assignedTo; }
}
