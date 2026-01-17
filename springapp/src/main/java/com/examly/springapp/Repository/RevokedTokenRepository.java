package com.examly.springapp.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.Entity.RevokedToken;

public interface RevokedTokenRepository extends JpaRepository<RevokedToken, String> {
}

