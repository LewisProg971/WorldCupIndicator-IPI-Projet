package com.example.worldcupindicator.repositories;

import com.example.worldcupindicator.model.Match;
import com.example.worldcupindicator.model.StatutMatch;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MatchRepository extends JpaRepository<Match, Long> {
  List<Match> findByStatut(StatutMatch statut);
}
