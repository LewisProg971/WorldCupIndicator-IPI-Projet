# World Cup Indicator · Backend Spring Boot

API REST pour gérer les joueurs, les rencontres, les pronostics et les ligues privées. La validation d’un score final déclenche le calcul des points et alimente les classements.

## Stack technique

| Composant | Configuration |
| --- | --- |
| Java | Cible Java 17 dans le POM |
| Serveur | Spring Boot 3.3.0, Spring Web et Tomcat |
| Persistance | Spring Data JPA, Hibernate, H2 en profil local et MariaDB par défaut |
| Compilation | Maven Wrapper, empaquetage WAR |

## Démarrage local

Installer un JDK 17 ou 21. Depuis le dossier `backend/`, lancer Spring Boot avec H2.

```powershell
.\mvnw.cmd -Plocal "-Dspring-boot.run.profiles=local" spring-boot:run
```

Sous Linux ou macOS :

```sh
./mvnw -Plocal -Dspring-boot.run.profiles=local spring-boot:run
```

Le profil Maven `local` ajoute le pilote H2. Le profil Spring `local` sélectionne la base en mémoire. La base démarre vide et les données disparaissent à l’arrêt. Tester le démarrage avec [GET /api/matchs](http://localhost:8080/api/matchs).

### MariaDB

Sans les profils `local`, la configuration utilise MariaDB. Préparer la base `worldcupdb` et un compte autorisé à y accéder. Renseigner les variables `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME` et `SPRING_DATASOURCE_PASSWORD` dans l’environnement, puis lancer `.\mvnw.cmd spring-boot:run` sous Windows ou `./mvnw spring-boot:run` sous Linux et macOS.

Lancer `.\mvnw.cmd package` pour générer le WAR dans `target/`. Cette commande utilise MariaDB pour le test de démarrage. Pour exécuter ce test avec H2, utiliser `.\mvnw.cmd -Plocal "-Dspring.profiles.active=local" test`.

## API REST

Les corps de requête sont au format JSON. Sur les routes marquées **Oui**, transmettre l’identifiant du joueur dans l’en-tête `X-User-Id`. L’inscription renvoie cet identifiant et le pseudo. Les réponses JSON masquent le mot de passe.

| Méthode et route | Corps ou paramètres | `X-User-Id` |
| --- | --- | --- |
| `POST /api/utilisateurs/inscription` | `pseudo`, `password` | — |
| `GET /api/matchs` | Filtre facultatif `statut=A_VENIR` ou `statut=TERMINE` | — |
| `POST /api/matchs/creer-test` | `equipeA`, `equipeB`, `dateCoupDenvoi` | — |
| `PUT /api/matchs/{id}/score` | `scoreFinalA`, `scoreFinalB` | — |
| `POST /api/pronostics` | `matchId`, `scorePreditA`, `scorePreditB` | Oui |
| `GET /api/pronostics/mes-pronostics` | — | Oui |
| `POST /api/ligues` | `nom` | Oui |
| `POST /api/ligues/rejoindre` | Paramètre de requête `codeSecret` | Oui |
| `GET /api/ligues/mes-ligues` | — | Oui |
| `GET /api/classements/general` | Tous les joueurs, par points décroissants | — |
| `GET /api/classements/ligue/{id}` | Membres de la ligue, par points décroissants | — |

La date `dateCoupDenvoi` suit le format ISO local sans fuseau, par exemple `2027-06-15T20:00:00`. Le serveur refuse les pronostics après le coup d’envoi selon son horloge. La saisie du score passe le match au statut `TERMINE`.

| Résultat du pronostic | Points |
| --- | ---: |
| Score exact | 150 |
| Bonne issue, victoire de la bonne équipe ou match nul | 100 |
| Mauvaise issue | 0 |

## Limites de la version de démonstration

- `X-User-Id` sert à identifier un joueur. Une mise en ligne publique exige une authentification, un contrôle des accès aux ligues et des autorisations pour les routes de gestion des matchs.
- Le stockage actuel des mots de passe est en clair. Utiliser uniquement des mots de passe de démonstration et ajouter un hachage avant un déploiement public.
- La saisie répétée d’un score final peut ajouter plusieurs fois les points. Une version publique doit rendre cette opération idempotente.

Consulter aussi les [exemples Postman](REQUETES_POSTMAN.md).
