package com.examly.springapp.Entity;


import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

import javax.persistence.Table;
import lombok.Data;

@Entity
@Table(name="Projects")
@Data
public class Project {
   @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int projectId;

    @Column(name="ProjectName")
    private String projectName;

    @Column(name="Description")
    private String description;

    @Column(name="StartDate")
    private String startDate;   

    @Column(name="EndDate")
    private String endDate;     

    @Column(name="Status")
    private String status;
    
    

}


