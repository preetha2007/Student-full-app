package com.example.demo.Modal;

import jakarta.annotation.Generated;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity 
@Table(name = "club") 
public class Club {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
    
private String clubName;
private String coordinator;
private String context;
private String email;
private String category;

public Club() {
}

public Club(String clubName, String coordinator,
            String context, String email, String category) {
    this.clubName = clubName;
    this.coordinator = coordinator;
    this.context = context;
    this.email = email;
    this.category = category;
}

public Long getId() {
    return id;
}

public String getClubName() {
    return clubName;
}

public void setClubName(String clubName) {
    this.clubName = clubName;
}

public String getCoordinator() {
    return coordinator;
}

public void setCoordinator(String coordinator) {
    this.coordinator = coordinator;
}

public String getContext() {
    return context;
}

public void setContext(String context) {
    this.context = context;
}

public String getEmail() {
    return email;
}

public void setEmail(String email) {
    this.email = email;
}

public String getCategory() {
    return category;
}

public void setCategory(String category) {
    this.category = category;
}
}