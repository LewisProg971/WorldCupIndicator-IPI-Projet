package com.example.worldcupindicator.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "rencontre") // "Match" est un mot réservé en SQL, on utilise "rencontre"
@Data
public class Match {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String equipeA;
  private String equipeB;
  private LocalDateTime dateCoupDenvoi;

  @Enumerated(EnumType.STRING)
  private StatutMatch statut = StatutMatch.A_VENIR;

  private Integer scoreFinalA;
  private Integer scoreFinalB;
}
