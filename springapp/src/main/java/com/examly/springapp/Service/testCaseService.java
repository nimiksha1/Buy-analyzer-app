package com.examly.springapp.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.Entity.TestCase;
import com.examly.springapp.Repository.testcaseRepo;

@Service
public class testCaseService {

    @Autowired
    private  testcaseRepo  repo;

    // Insert new test case
    public TestCase insertTestCaseData(TestCase data) {
        return repo.save(data);
    }

    // Fetch all test cases
    public List<TestCase> fetchTestCases() {
        return repo.findAll();
    }

    // Update test case
    public String updateTestCase(TestCase data, int id) {
        if (repo.existsById(id)) {
            repo.save(data);
            return "TestCase updated successfully";
        } else {
            return id + " TestCase not found";
        }
    }

    // Delete test case
    public String deleteTestCase(int id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return "TestCase deleted successfully";
        } else {
            return id + " TestCase not found";
        }
    }
}
