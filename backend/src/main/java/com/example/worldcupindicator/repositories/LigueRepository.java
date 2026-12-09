package com.example.worldcupindicator.repositories;

import com.example.worldcupindicator.model.Ligue;
import com.example.worldcupindicator.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface LigueRepository extends JpaRepository<Ligue, Long> {

  Optional<Ligue> findByCodeSecret(String codeSecret);

  List<Ligue> findByMembresContaining(Utilisateur utilisateur);
}
