package com.examly.springapp.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.examly.springapp.Entity.Bug;
import com.examly.springapp.Entity.BugAttachment;
import com.examly.springapp.Repository.BugAttachmentRepo;
import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import com.examly.springapp.Repository.bugRepo;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
@Service
public class BugAttachmentService {

    @Autowired
    private BugAttachmentRepo repo;

    @Autowired
    private bugRepo bRepo;

    private final String UPLOAD_DIR = System.getProperty("user.dir") + File.separator + "uploads" + File.separator;

    public BugAttachment uploadFile(MultipartFile file, int bugId, String uploadedBy) throws IOException {
        System.out.println("=== UPLOAD START ===");
        System.out.println("Bug ID: " + bugId);
        System.out.println("File: " + file.getOriginalFilename());
        System.out.println("Size: " + file.getSize());
        
        try {
            Bug bug = bRepo.findById(bugId).orElseThrow(() -> new RuntimeException("Bug not found"));
            System.out.println("Bug found with ID: " + bugId);

            File folder = new File(UPLOAD_DIR);
            if (!folder.exists()) {
                boolean created = folder.mkdirs();
                System.out.println("Directory created: " + created);
                if (!created) {
                    throw new IOException("Failed to create upload directory: " + folder.getAbsolutePath());
                }
            }
            System.out.println("Upload dir: " + folder.getAbsolutePath());

            String uniqueFileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            File targetFile = new File(folder, uniqueFileName);
            System.out.println("File path: " + targetFile.getAbsolutePath());
            
            file.transferTo(targetFile);
            System.out.println("File transferred successfully");

            BugAttachment attachment = new BugAttachment();
            attachment.setFileName(file.getOriginalFilename());
            attachment.setFileType(file.getContentType());
            attachment.setFileSize(file.getSize());
            attachment.setFileUrl(targetFile.getAbsolutePath());
            attachment.setUploadedAt(LocalDateTime.now());
            attachment.setUploadedBy(uploadedBy);
            attachment.setBug(bug);
            
            System.out.println("Saving attachment to database...");
            BugAttachment saved = repo.save(attachment);
            System.out.println("Attachment saved with ID: " + saved.getAttachmentId());
            System.out.println("=== UPLOAD SUCCESS ===");
            return saved;
        } catch (Exception e) {
            System.err.println("=== UPLOAD ERROR ===");
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }
    public List<BugAttachment> getAllAttachments() {
        return repo.findAll();
    }

    public List<BugAttachment> getAttachmentsByBugId(int bugId) {
        return repo.findByBug_BugId(bugId);
    }

    public ResponseEntity<Resource> downloadFile(int id) {
        BugAttachment attachment = repo.findById(id)
            .orElseThrow(() -> new RuntimeException("Attachment not found"));
        
        File file = new File(attachment.getFileUrl());
        if (!file.exists()) {
            throw new RuntimeException("File not found on disk");
        }
        
        Resource resource = new FileSystemResource(file);
        
        return ResponseEntity.ok()
            .contentType(MediaType.APPLICATION_OCTET_STREAM)
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + attachment.getFileName() + "\"")
            .body(resource);
    }

    public boolean bugExists(int bugId) {
        return bRepo.existsById(bugId);
    }

    public String deleteAttachment(int id) {
        if (repo.existsById(id)) {
            BugAttachment attachment = repo.findById(id).orElse(null);
            if (attachment != null) {
                // Delete physical file
                File file = new File(attachment.getFileUrl());
                if (file.exists()) {
                    file.delete();
                }
            }
            repo.deleteById(id);
            return "Attachment deleted successfully";
        }
        return "Attachment not found";
    }
}

