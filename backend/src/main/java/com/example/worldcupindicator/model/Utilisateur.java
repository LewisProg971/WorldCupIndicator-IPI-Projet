package com.example.worldcupindicator.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
public class Utilisateur {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(unique = true, nullable = false)
  private String pseudo;

  @JsonIgnore
  private String password;

  private int points = 0;

  @ManyToMany(mappedBy = "membres")
  @JsonIgnore
  private List<Ligue> ligues = new ArrayList<>();
}
