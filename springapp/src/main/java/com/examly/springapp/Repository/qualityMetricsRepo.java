package com.examly.springapp.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.Entity.qualityMetrics;

@Repository
public interface qualityMetricsRepo extends JpaRepository<qualityMetrics,Integer>{

}
