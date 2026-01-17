package com.examly.springapp.Controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.Entity.Project;
import com.examly.springapp.Service.projectService;

@RestController
@RequestMapping("/api/Projects")
public class ProjectController {

@Autowired
	projectService sp;
	  
	@PostMapping
	public Project insertuserDetails(@RequestBody Project data)
	{
		return sp.insertuserData(data);
	}
	
	//http://localhost:8080/fetchuserData
	@GetMapping
	public List< Project>fetchuserdata()
	{
		return sp.fetchuser();
	}
	@PutMapping("/{userid}")
	public String updateuserdetails(@RequestBody Project data,@PathVariable int userid)
	{
		return sp.updateuser(data,userid);
	}
	@DeleteMapping("/{userid}")
	public String deleteuserdetails(@PathVariable int userid)
	{
		return sp.deleteuser(userid);
	}
}
