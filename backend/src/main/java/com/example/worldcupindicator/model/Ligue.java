package com.example.worldcupindicator.model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
public class Ligue {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String nom;

  @Column(unique = true)
  private String codeSecret;

  @ManyToMany
  @JoinTable(
    name = "ligue_utilisateur",
    joinColumns = @JoinColumn(name = "ligue_id"),
    inverseJoinColumns = @JoinColumn(name = "utilisateur_id")
  )
  private List<Utilisateur> membres = new ArrayList<>();
}
