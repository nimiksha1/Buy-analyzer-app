package com.examly.springapp.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.Entity.qualityMetrics;
import com.examly.springapp.Service.qualityMetricsService;

@RestController
@CrossOrigin(origins = "http://localhost:8081")
@RequestMapping("/api/qualityMetrics")
public class QualityMetricsController {
    
    @Autowired
    private qualityMetricsService sq;
    
    @PostMapping
    public qualityMetrics insertMetricsDetails(@RequestBody qualityMetrics data) {
        return sq.insertMetricsData(data);
    }
    
    @GetMapping
    public List<qualityMetrics> fetchMetricsData() {
        return sq.fetchMetrics();
    }
    
    @PutMapping("/{userid}")
    public String updateMetricsDetails(@RequestBody qualityMetrics data, @PathVariable int userid) {
        return sq.updateMetrics(data, userid);
    }
    
    @DeleteMapping("/{userid}")
    public String deleteMetricsDetails(@PathVariable int userid) {
        return sq.deleteMetrics(userid);
    }
}