package com.examly.springapp.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.Entity.Team;
@Repository
public interface TeamRepo extends JpaRepository<Team,Integer>{

}
