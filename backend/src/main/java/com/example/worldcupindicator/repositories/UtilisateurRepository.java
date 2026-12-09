package com.example.worldcupindicator.repositories;


import com.example.worldcupindicator.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {
  Optional<Utilisateur> findByPseudo(String pseudo);
  List<Utilisateur> findAllByOrderByPointsDesc();
}
