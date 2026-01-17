package com.examly.springapp.Service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.Entity.Project;
import com.examly.springapp.Repository.projectRepo;

@Service
public class projectService {


@Autowired
projectRepo rs;
    public Project insertuserData(Project data) {
       return rs.save(data);
    }

    public List<Project> fetchuser() {
        return rs.findAll();
    }

    public String updateuser(Project data, int userid) {
        if(rs.existsById(userid))
		{
			rs.save(data);
			return "data updated successfully";
		}
		else
		{
			return userid+"Data not found";
		}
    }

    public String deleteuser(int userid) {
        if(rs.existsById(userid)) {
			rs.deleteById(userid);
		return "data deleted successfully";
		}
		else
		{
			return userid+"Data not found";
		}
}
}
