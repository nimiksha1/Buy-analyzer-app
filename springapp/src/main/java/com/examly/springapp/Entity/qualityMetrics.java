package com.examly.springapp.Entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;

@Entity
@Table(name="Qualitymetrics")
@Data
public class qualityMetrics {

     @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
 @Column(name="BugCount")
    private int bugCount;

    @Column(name="ResolvedCount")
    private int resolvedCount;

    @Column(name="AvgResolutionTime")
    private double avgResolutionTime;   // e.g., in hours or days

    @Column(name="QualityScore")
    private double qualityScore;

    @Column(name="CalculatedDate")
    private String calculatedDate;
}
