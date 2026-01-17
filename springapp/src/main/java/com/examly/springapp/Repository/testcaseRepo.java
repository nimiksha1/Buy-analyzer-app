package com.examly.springapp.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.Entity.TestCase;
@Repository
public interface testcaseRepo extends JpaRepository<TestCase,Integer>{

}
