package com.examly.springapp.Controller;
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

import com.examly.springapp.Entity.Bug;
import com.examly.springapp.Service.bugService;

import java.util.List;
@RestController
@RequestMapping("/api/Bug")
@CrossOrigin(origins = "http://localhost:8081")
public class ControllerBug {
@Autowired
	bugService sb; 
	@PostMapping
	public Bug insertBugDetails(@RequestBody Bug data)
	{
		return sb.insertBugData(data);
	}
	
	//http://localhost:8080/fetchuserData
	@GetMapping
	public List<Bug>fetchBugdata()
	{
		System.out.println("Fetching all bugs...");
		List<Bug> bugs = sb.fetchBug();
		System.out.println("Found " + bugs.size() + " bugs");
		return bugs;
	}
	@PutMapping("/{userid}")
	public String updateBugdetails(@RequestBody Bug data,@PathVariable int userid)
	{
		return sb.updateBug(data,userid);
	}
	@DeleteMapping("/{userid}")
	public String deleteBugdetails(@PathVariable int userid)
	{
		return sb.deleteBug(userid);
	}

	@GetMapping("/reporter/{reporter}")
	public List<Bug> getBugsByReporter(@PathVariable String reporter) {
		return sb.getBugsByReporter(reporter);
	}

	@GetMapping("/stats")
	public java.util.Map<String, Object> getBugStats() {
		return sb.getBugStatistics();
	}

}
