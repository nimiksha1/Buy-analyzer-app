package com.examly.springapp.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.Entity.qualityMetrics;
import com.examly.springapp.Repository.qualityMetricsRepo;

@Service
public class qualityMetricsService {

    @Autowired
qualityMetricsRepo rm;
    public qualityMetrics insertMetricsData(qualityMetrics data) {
       return rm.save(data);
    }

    public List<qualityMetrics> fetchMetrics() {
        return rm.findAll();
    }

    public String updateMetrics(qualityMetrics data, int userid) {
        if(rm.existsById(userid))
		{
			rm.save(data);
			return "data updated successfully";
		}
		else
		{
			return userid+"Data not found";
		}
    }

    public String deleteMetrics(int userid) {
        if(rm.existsById(userid)) {
			rm.deleteById(userid);
		return "data deleted successfully";
		}
		else
		{
			return userid+"Data not found";
		}
    }

}
