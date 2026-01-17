package com.examly.springapp.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.examly.springapp.Entity.User;
import com.examly.springapp.Repository.userRepo;


@Service
public class userService {

@Autowired
userRepo ur;

@Autowired
PasswordEncoder passwordEncoder;

    public User insertuserData(User data) throws Exception {
        // Validate required fields
        if (data.getUsername() == null || data.getUsername().trim().isEmpty()) {
            throw new Exception("Username is required");
        }
        if (data.getEmail() == null || data.getEmail().trim().isEmpty()) {
            throw new Exception("Email is required");
        }
        if (data.getPassword() == null || data.getPassword().trim().isEmpty()) {
            throw new Exception("Password is required");
        }
        if (data.getRole() == null) {
            throw new Exception("Role is required");
        }

        // Check duplicate username
        if (ur.findByUsernameIgnoreCase(data.getUsername()).isPresent()) {
            throw new Exception("Username already exists");
        }

        // Check duplicate email
        if (ur.findByEmailIgnoreCase(data.getEmail()).isPresent()) {
            throw new Exception("Email already exists");
        }

        // Encode password before saving
        data.setPassword(passwordEncoder.encode(data.getPassword()));

        return ur.save(data);
    }

    public List<User> fetchuser() {
        return ur.findAll();
    }

    public String updateuser(User data, int userid) {
        if(ur.existsById(userid))
		{
			ur.save(data);
			return "data updated successfully";
		}
		else
		{
			return userid+"Data not found";
		}
    }

    public String deleteuser(int userid) {
        if(ur.existsById(userid)) {
			ur.deleteById(userid);
		return "data deleted successfully";
		}
		else
		{
			return userid+"Data not found";
		}
    }

    public User findByEmail(String email) {
        return ur.findByEmailIgnoreCase(email).orElse(null);
    }
    
    public User findByUsername(String username) {
        return ur.findByUsername(username).orElse(null);
    }
    
    public boolean checkPassword(String rawPassword, String encodedPassword) {
        return passwordEncoder.matches(rawPassword, encodedPassword);
    }
}
