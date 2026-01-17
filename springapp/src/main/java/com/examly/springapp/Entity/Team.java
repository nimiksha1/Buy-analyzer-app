package com.examly.springapp.Entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;

@Entity
@Table(name="Team")
@Data
public class Team {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer TeamId;

    @Column(name="teamName", nullable=false)
    private String teamName;

    @Column(name="description")
    private String description;

    // // Each team has many users
    // @OneToMany(mappedBy = "team")
    // private List<User> members;
}

