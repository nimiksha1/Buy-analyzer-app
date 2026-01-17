package com.examly.springapp.Controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.Entity.User;
import com.examly.springapp.Service.userService;
@RestController
@CrossOrigin(origins = "http://localhost:8081")
@RequestMapping("/api/User")
public class userController {

@Autowired
	userService us;
	
	@PostMapping
	public ResponseEntity<?> insertuserDetails(@RequestBody User data)
	{
		try {
			System.out.println("Received signup request: " + data.getUsername() + ", " + data.getEmail() + ", " + data.getRole());
			User savedUser = us.insertuserData(data);
			return ResponseEntity.ok(savedUser);
		} catch (Exception e) {
			System.out.println("Signup error: " + e.getMessage());
			e.printStackTrace();
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
		}
	}
	
	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody User loginData) {
		System.out.println("Login attempt via /api/User/login for: " + loginData.getUsername());
		
		// Find user by username
		User user = us.findByUsername(loginData.getUsername());
		if (user == null) {
			System.out.println("User not found: " + loginData.getUsername());
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not found");
		}
		
		System.out.println("Comparing passwords:");
		System.out.println("Input password: [" + loginData.getPassword() + "]");
		System.out.println("Stored password: [" + user.getPassword() + "]");
		System.out.println("Passwords match: " + loginData.getPassword().equals(user.getPassword()));
		
		// Check password
		if (us.checkPassword(loginData.getPassword(), user.getPassword())) {
			System.out.println("Login successful for: " + user.getUsername());
			return ResponseEntity.ok(user);
		} else {
			System.out.println("Invalid password for: " + loginData.getUsername());
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid password");
		}
	}
	
	@PostMapping("/test")
	public ResponseEntity<?> testEndpoint() {
		return ResponseEntity.ok("Backend is working!");
	}
	
	//http://localhost:8080/fetchuserData
	@GetMapping
	public List<User>fetchuserdata()
	{
		return us.fetchuser();
	}
	
	@GetMapping("/email/{email}")
	public ResponseEntity<User> getUserByEmail(@PathVariable String email) {
		User user = us.findByEmail(email);
		if (user != null) {
			return ResponseEntity.ok(user);
		} else {
			return ResponseEntity.notFound().build();
		}
	}
	@PutMapping("/{userid}")
	public String updateuserdetails(@RequestBody User data,@PathVariable int userid)
	{
		return us.updateuser(data,userid);
	}
	@DeleteMapping("/{userid}")
	public String deleteuserdetails(@PathVariable int userid)
	{
		return us.deleteuser(userid);
	}
}


