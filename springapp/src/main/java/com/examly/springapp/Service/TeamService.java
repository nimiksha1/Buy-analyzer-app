package com.examly.springapp.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.Entity.Team;
import com.examly.springapp.Repository.TeamRepo;

import java.util.List;


@Service
public class TeamService {

    @Autowired
    private TeamRepo repo;

    public Team createTeam(Team team) {
        return repo.save(team);
    }

    public List<Team> getAllTeams() {
        return repo.findAll();
    }

    public Team getTeamById(int id) {
        return repo.findById(id).orElse(null);
    }

   public String updateTeam(int id, Team updatedTeam) {
        if (repo.existsById(id)) {
            repo.save(updatedTeam);   // directly save new data
            return "Team updated successfully";
        } else {
            return "Team not found with id " + id;
        }
    }

    public String deleteTeam(int id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return "Team deleted successfully";
        }
        return "Team not found with id " + id;
    }
}
