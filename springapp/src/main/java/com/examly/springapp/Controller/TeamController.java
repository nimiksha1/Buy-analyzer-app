package com.examly.springapp.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.Entity.Team;
import com.examly.springapp.Service.TeamService;

import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamController {

    @Autowired
    private TeamService service;

    // Create new team
    @PostMapping
    public Team createTeam(@RequestBody Team team) {
        return service.createTeam(team);
    }

    // Get all teams
    @GetMapping
    public List<Team> getAllTeams() {
        return service.getAllTeams();
    }

    // Get team by id
    @GetMapping("/{id}")
    public Team getTeamById(@PathVariable int id) {
        return service.getTeamById(id);
    }

    // Update team
    @PutMapping("/{id}")
    public String updateTeam(@PathVariable int id, @RequestBody Team updatedTeam) {
        return service.updateTeam(id, updatedTeam);
    }

    // Delete team
    @DeleteMapping("/{id}")
    public String deleteTeam(@PathVariable int id) {
        return service.deleteTeam(id);
    }
}
