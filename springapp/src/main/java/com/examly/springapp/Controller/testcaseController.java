package com.examly.springapp.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.Entity.TestCase;
import com.examly.springapp.Service.testCaseService;

import java.util.List;

@RestController
@RequestMapping("/api/testcase")
public class testcaseController {
    
    @Autowired
    private testCaseService service;
    
    @PostMapping
    public TestCase insertTestCase(@RequestBody TestCase data) {
        return service.insertTestCaseData(data);
    }
    
    @GetMapping
    public List<TestCase> fetchTestCaseData() {
        return service.fetchTestCases();
    }
    
    @PutMapping("/{id}")
    public String updateTestCase(@RequestBody TestCase data, @PathVariable int id) {
        return service.updateTestCase(data, id);
    }
    
    @DeleteMapping("/{id}")
    public String deleteTestCase(@PathVariable int id) {
        return service.deleteTestCase(id);
    }
}
