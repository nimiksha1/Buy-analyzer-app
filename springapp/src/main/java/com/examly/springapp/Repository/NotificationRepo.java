package com.examly.springapp.Repository;

import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import com.examly.springapp.Entity.Notification;
@Repository
public interface NotificationRepo extends JpaRepository<Notification,Integer>{
    List<Notification> findByUserIdOrderByCreatedAtDesc(int userId);
    List<Notification> findByUserIdAndIsReadFalseOrderByCreatedAtDesc(int userId);
}
