package com.examly.springapp.Entity;

import lombok.*;
import java.util.Date;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "revoked_tokens")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RevokedToken {

    @Id
    private String token;
    private Date revokedAt = new Date();

    public RevokedToken(String token) {
        this.token = token;
        this.revokedAt = new Date();
    }
}
