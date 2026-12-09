package com.example.worldcupindicator.repositories;

import com.example.worldcupindicator.model.Match;
import com.example.worldcupindicator.model.Pronostic;
import com.example.worldcupindicator.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PronosticRepository extends JpaRepository<Pronostic, Long> {
  List<Pronostic> findByMatch(Match match);
  List<Pronostic> findByUtilisateur(Utilisateur utilisateur);
}
