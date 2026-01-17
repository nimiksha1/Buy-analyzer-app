package com.examly.springapp.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.Entity.BugAttachment;
import java.util.List;

@Repository
public interface BugAttachmentRepo extends JpaRepository<BugAttachment,Integer>{
    List<BugAttachment> findByBug_BugId(int bugId);
}
