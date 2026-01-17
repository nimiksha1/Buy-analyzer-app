package com.examly.springapp.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.examly.springapp.Entity.BugAttachment;
import com.examly.springapp.Service.BugAttachmentService;

import java.util.List;

@RestController
@RequestMapping("/api/attachments")
@CrossOrigin(origins = "http://localhost:8081")
public class BugAttachmentController {

    @Autowired
    private BugAttachmentService service;

    @PostMapping("/upload/{bugId}")
    public ResponseEntity<?> uploadFile(
            @PathVariable int bugId,
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "uploadedBy", defaultValue = "Tester") String uploadedBy) {
        System.out.println("Upload request received for bug: " + bugId);
        System.out.println("File name: " + file.getOriginalFilename());
        System.out.println("File size: " + file.getSize());
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("File is empty");
            }
            BugAttachment attachment = service.uploadFile(file, bugId, uploadedBy);
            System.out.println("File uploaded successfully with ID: " + attachment.getAttachmentId());
            return ResponseEntity.ok(attachment);
        } catch (Exception e) {
            System.err.println("Upload error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                 .body("Error uploading file: " + e.getMessage());
        }
    }

    @GetMapping("/bug/{bugId}")
    public ResponseEntity<List<BugAttachment>> getAttachmentsByBugId(@PathVariable int bugId) {
        System.out.println("Getting attachments for bug: " + bugId);
        try {
            List<BugAttachment> attachments = service.getAttachmentsByBugId(bugId);
            System.out.println("Found " + attachments.size() + " attachments");
            return ResponseEntity.ok(attachments);
        } catch (Exception e) {
            System.err.println("Error getting attachments: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Attachment service is working!");
    }

    @GetMapping("/test/{bugId}")
    public ResponseEntity<String> testBugExists(@PathVariable int bugId) {
        try {
            boolean exists = service.bugExists(bugId);
            return ResponseEntity.ok("Bug " + bugId + " exists: " + exists);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                 .body("Error: " + e.getMessage());
        }
    }



    @GetMapping
    public List<BugAttachment> getAllAttachments() {
        return service.getAllAttachments();
    }

    @GetMapping("/download/{id}")
    public ResponseEntity<?> downloadFile(@PathVariable int id) {
        try {
            return service.downloadFile(id);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                 .body("Error downloading file: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAttachment(@PathVariable int id) {
        try {
            String result = service.deleteAttachment(id);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                 .body("Error deleting attachment: " + e.getMessage());
        }
    }
}
