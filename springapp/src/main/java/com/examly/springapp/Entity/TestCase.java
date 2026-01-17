package com.examly.springapp.Entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;
@Entity
@Table(name="TestCases")
@Data
public class TestCase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name="Title")
    private String title;

    @Column(name="Steps")
    private String steps;

    @Column(name="ExpectedResult")
    private String expectedResult;

    @Column(name="ActualResult")
    private String actualResult;

    @Column(name="Status")
    private String status;
}

