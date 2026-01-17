package com.examly.springapp.Service;
import java.util.List;
import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.Entity.Bug;
import com.examly.springapp.Repository.bugRepo;

@Service
public class bugService {

@Autowired
bugRepo rb;

@Autowired
NotificationService notificationService;
    public Bug insertBugData(Bug data) {
        if (data.getStatus() == null || data.getStatus().trim().isEmpty()) {
            data.setStatus("Open");
        }
        if (data.getPriority() == null || data.getPriority().trim().isEmpty()) {
            data.setPriority("Low");
        }
        data.setCreatedDate(LocalDateTime.now());
        Bug savedBug = rb.save(data);
        
        // Trigger notification for new bug
        notificationService.createBugNotification(savedBug.getBugId(), savedBug.getTitle(), savedBug.getReporter());
        
        return savedBug;
    }

    public List<Bug> fetchBug() {
        List<Bug> bugs = rb.findAll();
        System.out.println("Fetched " + bugs.size() + " bugs");
        return bugs;
    }

    public String updateBug(Bug data, int userid) {
        if(rb.existsById(userid)) {
            Bug existingBug = rb.findById(userid).get();
            String oldStatus = existingBug.getStatus();
            Integer oldAssignedTo = existingBug.getAssignedTo();
            
            if(data.getStatus() != null) {
                existingBug.setStatus(data.getStatus());
            }
            if(data.getAssignedTo() != null) {
                existingBug.setAssignedTo(data.getAssignedTo());
            }
            rb.save(existingBug);
            
            // Trigger notifications based on changes
            if(data.getAssignedTo() != null && !data.getAssignedTo().equals(oldAssignedTo)) {
                notificationService.bugAssignedNotification(existingBug.getBugId(), existingBug.getTitle(), data.getAssignedTo());
            }
            if(data.getStatus() != null && "Resolved".equals(data.getStatus()) && !"Resolved".equals(oldStatus)) {
                notificationService.bugResolvedNotification(existingBug.getBugId(), existingBug.getTitle(), existingBug.getReporter());
            }
            if(data.getStatus() != null && "Closed".equals(data.getStatus()) && !"Closed".equals(oldStatus)) {
                notificationService.bugClosedNotification(existingBug.getBugId(), existingBug.getTitle());
            }
            
            return "Bug updated successfully";
        } else {
            return "Bug with ID " + userid + " not found";
        }
    }

    public String deleteBug(int userid) {
        if(rb.existsById(userid)) {
			rb.deleteById(userid);
		return "data deleted successfully";
		}
		else
		{
			return userid+"Data not found";
		}
    }

    public List<Bug> getBugsByReporter(String reporter) {
        return rb.findByReporter(reporter);
    }

    public java.util.Map<String, Object> getBugStatistics() {
        java.util.Map<String, Object> stats = new java.util.HashMap<>();
        
        try {
            long totalBugs = rb.count();
            
            java.util.Map<String, Long> statusCounts = new java.util.HashMap<>();
            statusCounts.put("Open", rb.countByStatus("Open"));
            statusCounts.put("In Progress", rb.countByStatus("In Progress"));
            statusCounts.put("Resolved", rb.countByStatus("Resolved"));
            statusCounts.put("Closed", rb.countByStatus("Closed"));
            
            java.util.Map<String, Long> priorityCounts = new java.util.HashMap<>();
            priorityCounts.put("Low", rb.countByPriority("Low"));
            priorityCounts.put("Medium", rb.countByPriority("Medium"));
            priorityCounts.put("High", rb.countByPriority("High"));
            priorityCounts.put("Critical", rb.countByPriority("Critical"));
            
            stats.put("statusCounts", statusCounts);
            stats.put("priorityCounts", priorityCounts);
            stats.put("totalBugs", totalBugs);
            
            System.out.println("Statistics: Total=" + totalBugs + ", Open=" + statusCounts.get("Open") + ", Closed=" + statusCounts.get("Closed"));
            
        } catch (Exception e) {
            System.out.println("Error getting statistics: " + e.getMessage());
            e.printStackTrace();
        }
        
        return stats;
    }

}

