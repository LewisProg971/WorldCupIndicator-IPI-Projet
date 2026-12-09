package com.example.worldcupindicator.controller;

import com.example.worldcupindicator.dto.InscriptionRequest;
import com.example.worldcupindicator.dto.LigueRequest;
import com.example.worldcupindicator.dto.PronosticRequest;
import com.example.worldcupindicator.dto.ScoreRequest;
import com.example.worldcupindicator.model.*;
import com.example.worldcupindicator.services.WorldCupService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class WorldCupController {

  @Autowired
  private WorldCupService service;

  // 1. Inscription du joueur
  @PostMapping("/utilisateurs/inscription")
  public ResponseEntity<Utilisateur> inscription(@RequestBody InscriptionRequest req) {
    return ResponseEntity.ok(service.inscrireUtilisateur(req));
  }


  // 2. Affichage calendrier des matchs (avec filtre optionnel)
  @GetMapping("/matchs")
  public ResponseEntity<List<Match>> getMatchs(@RequestParam(required = false) StatutMatch statut) {
    return ResponseEntity.ok(service.obtenirMatchs(statut));
  }


  // 3. Enregistrement d'un pari
  @PostMapping("/pronostics")
  public ResponseEntity<?> parier(@RequestBody PronosticRequest req, @RequestHeader("X-User-Id") Long userId) {
    try {
      return ResponseEntity.ok(service.enregistrerProno(req, userId));
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(e.getMessage());
    }
  }


  // 4. Historique de gloire ou de honte
  @GetMapping("/pronostics/mes-pronostics")
  public ResponseEntity<List<Pronostic>> getMesPronos(@RequestHeader("X-User-Id") Long userId) {
    return ResponseEntity.ok(service.obtenirMesPronos(userId));
  }


  // 5. Coup de sifflet final (Saisie du score par l'Admin -> Avalanche de points)
  @PutMapping("/matchs/{id}/score")
  public ResponseEntity<Match> setScore(@PathVariable Long id, @RequestBody ScoreRequest req) {
    return ResponseEntity.ok(service.validerScoreMatch(id, req));
  }


  // 6. Création d'une ligue privée
  @PostMapping("/ligues")
  public ResponseEntity<Ligue> creerLigue(@RequestBody LigueRequest req, @RequestHeader("X-User-Id") Long userId) {
    return ResponseEntity.ok(service.creerLigue(req, userId));
  }


  // 7. Rejoindre une ligue via code secret
  @PostMapping("/ligues/rejoindre")
  public ResponseEntity<?> rejoindreLigue(@RequestParam String codeSecret, @RequestHeader("X-User-Id") Long userId) {
    try {
      return ResponseEntity.ok(service.rejoindreLigue(codeSecret, userId));
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(e.getMessage());
    }
  }


  // 8. Liste des ligues du joueur connecté
  @GetMapping("/ligues/mes-ligues")
  public ResponseEntity<List<Ligue>> getMesLigues(@RequestHeader("X-User-Id") Long userId) {
    return ResponseEntity.ok(service.obtenirMesLigues(userId));
  }


  // 9. Classement Général mondial
  @GetMapping("/classements/general")
  public ResponseEntity<List<Utilisateur>> getClassementGeneral() {
    return ResponseEntity.ok(service.obtenirClassementGeneral());
  }


  // 10. Classement interne à une ligue spécifique
  @GetMapping("/classements/ligue/{id}")
  public ResponseEntity<List<Utilisateur>> getClassementLigue(@PathVariable Long id) {
    return ResponseEntity.ok(service.obtenirClassementLigue(id));
  }


  // Endpoint bonus pour ajouter rapidement un match de test en local (Postman)
  @PostMapping("/matchs/creer-test")
  public ResponseEntity<Match> creerMatchTest(@RequestBody Match match) {
    return ResponseEntity.ok(service.creerMatchManuel(match));
  }

}
