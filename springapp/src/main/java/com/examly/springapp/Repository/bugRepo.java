package com.examly.springapp.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

import com.examly.springapp.Entity.Bug;

@Repository
public interface  bugRepo extends JpaRepository<Bug,Integer>{
    List<Bug> findByReporter(String reporter);
    
    @Query("SELECT COUNT(b) FROM Bug b WHERE b.status = ?1")
    long countByStatus(String status);
    
    @Query("SELECT COUNT(b) FROM Bug b WHERE b.priority = ?1")
    long countByPriority(String priority);
}
