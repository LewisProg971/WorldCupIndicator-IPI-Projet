package com.example.worldcupindicator.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Pronostic {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne
  @JoinColumn(name = "utilisateur_id")
  private Utilisateur utilisateur;

  @ManyToOne
  @JoinColumn(name = "match_id")
  private Match match;

  private int scorePreditA;
  private int scorePreditB;

  private Integer pointsGagnes; // Optionnel : pour suivre l'historique
}
