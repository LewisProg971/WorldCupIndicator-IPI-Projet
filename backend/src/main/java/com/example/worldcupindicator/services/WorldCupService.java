package com.example.worldcupindicator.services;

import com.example.worldcupindicator.dto.InscriptionRequest;
import com.example.worldcupindicator.dto.LigueRequest;
import com.example.worldcupindicator.dto.PronosticRequest;
import com.example.worldcupindicator.dto.ScoreRequest;
import com.example.worldcupindicator.model.*;
import com.example.worldcupindicator.repositories.LigueRepository;
import com.example.worldcupindicator.repositories.MatchRepository;
import com.example.worldcupindicator.repositories.PronosticRepository;
import com.example.worldcupindicator.repositories.UtilisateurRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class WorldCupService {

  @Autowired
  private UtilisateurRepository utilisateurRepository;
  @Autowired private MatchRepository matchRepository;
  @Autowired private PronosticRepository pronosticRepository;
  @Autowired private LigueRepository ligueRepository;

  public Utilisateur inscrireUtilisateur(InscriptionRequest req) {
    if(utilisateurRepository.findByPseudo(req.getPseudo()).isPresent()) {
      throw new RuntimeException("Ce pseudo est déjà pris !");
    }
    Utilisateur u = new Utilisateur();
    u.setPseudo(req.getPseudo());
    u.setPassword(req.getPassword()); // En localhost simple, pas de hashage pour l'instant
    return utilisateurRepository.save(u);
  }


  public List<Match> obtenirMatchs(StatutMatch statut) {
    if (statut != null) return matchRepository.findByStatut(statut);
    return matchRepository.findAll();
  }


  public Pronostic enregistrerProno(PronosticRequest req, Long userId) {
    Utilisateur utilisateur = utilisateurRepository.findById(userId)
      .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    Match match = matchRepository.findById(req.getMatchId())
      .orElseThrow(() -> new RuntimeException("Match non trouvé"));

    // TRICHE INTERDITE : Verrouillage au coup d'envoi
    if (LocalDateTime.now().isAfter(match.getDateCoupDenvoi())) {
      throw new RuntimeException("Trop tard ! Le match a déjà commencé ou est terminé.");
    }

    Pronostic prono = new Pronostic();
    prono.setUtilisateur(utilisateur);
    prono.setMatch(match);
    prono.setScorePreditA(req.getScorePreditA());
    prono.setScorePreditB(req.getScorePreditB());
    return pronosticRepository.save(prono);
  }


  public List<Pronostic> obtenirMesPronos(Long userId) {
    Utilisateur u = utilisateurRepository.findById(userId).orElseThrow();
    return pronosticRepository.findByUtilisateur(u);
  }


  // LE MOTEUR DE POINTS AUTOMATIQUE
  public Match validerScoreMatch(Long matchId, ScoreRequest req) {
    Match match = matchRepository.findById(matchId)
      .orElseThrow(() -> new RuntimeException("Match non trouvé"));

    match.setScoreFinalA(req.getScoreFinalA());
    match.setScoreFinalB(req.getScoreFinalB());
    match.setStatut(StatutMatch.TERMINE);
    matchRepository.save(match);

    List<Pronostic> pronos = pronosticRepository.findByMatch(match);
    for (Pronostic prono : pronos) {
      int points = calculerPoints(prono.getScorePreditA(), prono.getScorePreditB(),
        req.getScoreFinalA(), req.getScoreFinalB());
      prono.setPointsGagnes(points);

      Utilisateur joueur = prono.getUtilisateur();
      joueur.setPoints(joueur.getPoints() + points);
      utilisateurRepository.save(joueur);
    }
    return match;
  }


  private int calculerPoints(int pronoA, int pronoB, int realA, int realB) {
    // 1. Score exact (100 pts issue + 50 pts bonus) = 150 points
    if (pronoA == realA && pronoB == realB) {
      return 150;
    }
    // 2. Bonne issue (Victoire A, Victoire B ou Nul) = 100 points
    boolean memeIssue = (pronoA > pronoB && realA > realB) ||
      (pronoB > pronoA && realB > realA) ||
      (pronoA == pronoB && realA == realB);
    if (memeIssue) {
      return 100;
    }
    // 3. Dans les choux
    return 0;
  }


  public Ligue creerLigue(LigueRequest req, Long userId) {
    Utilisateur u = utilisateurRepository.findById(userId).orElseThrow();
    Ligue ligue = new Ligue();
    ligue.setNom(req.getNom());
    // Génération d'un code VIP unique de 6 caractères alphanumériques
    ligue.setCodeSecret(UUID.randomUUID().toString().substring(0, 6).toUpperCase());
    ligue.getMembres().add(u);
    return ligueRepository.save(ligue);
  }


  public Ligue rejoindreLigue(String codeSecret, Long userId) {
    Ligue ligue = ligueRepository.findByCodeSecret(codeSecret.toUpperCase())
      .orElseThrow(() -> new RuntimeException("Code VIP invalide !"));
    Utilisateur u = utilisateurRepository.findById(userId).orElseThrow();

    if (!ligue.getMembres().contains(u)) {
      ligue.getMembres().add(u);
      ligueRepository.save(ligue);
    }
    return ligue;
  }


  public List<Ligue> obtenirMesLigues(Long userId) {
    Utilisateur u = utilisateurRepository.findById(userId).orElseThrow();
    return ligueRepository.findByMembresContaining(u);
  }


  public List<Utilisateur> obtenirClassementGeneral() {
    return utilisateurRepository.findAllByOrderByPointsDesc();
  }


  public List<Utilisateur> obtenirClassementLigue(Long ligueId) {
    Ligue ligue = ligueRepository.findById(ligueId)
      .orElseThrow(() -> new RuntimeException("Ligue introuvable"));
    List<Utilisateur> membres = ligue.getMembres();
    // Tri manuel des membres par points décroissants
    membres.sort((u1, u2) -> Integer.compare(u2.getPoints(), u1.getPoints()));
    return membres;
  }


  // Méthode utilitaire pour ajouter des matchs de test facilement en localhost
  public Match creerMatchManuel(Match m) {
    return matchRepository.save(m);
  }

}
