# World Cup Indicator

Application de pronostics pour la Coupe du Monde de football. Les joueurs prédisent les scores avant le coup d’envoi, cumulent des points et se retrouvent dans le classement général ou dans celui de leur ligue privée.

## Structure du projet

| Dossier | Rôle | Technologies |
| --- | --- | --- |
| [frontend/](frontend/README.md) | Interface de jeu en français | Angular 21, TypeScript |
| [backend/](backend/README.md) | API REST, persistance et calcul des points | Java 17, Spring Boot 3.3, Spring Data JPA, H2 ou MariaDB |

En développement, le navigateur accède à Angular sur le port 4200. Angular transmet les requêtes `/api` à Spring Boot sur le port 8080. Le backend conserve les joueurs, les matchs, les pronostics et les ligues.

## Démarrage rapide

Installer un JDK 17 ou 21 et Node.js 24 avec npm. Depuis la racine du projet, ouvrir deux terminaux.

**Terminal 1 · Spring Boot avec H2**

```powershell
cd backend
.\mvnw.cmd -Plocal "-Dspring-boot.run.profiles=local" spring-boot:run
```

Sous Linux ou macOS, remplacer `.\mvnw.cmd` par `./mvnw`. Le profil H2 démarre avec une base vide en mémoire.

**Terminal 2 · Angular**

```powershell
cd frontend
npm ci
npm start
```

Ouvrir [World Cup Indicator sur le port 4200](http://localhost:4200). L’API est disponible sur [le port 8080](http://localhost:8080/api/matchs).

## Parcours de démonstration

1. Dans l’**Espace joueur**, créer un compte avec un mot de passe réservé à la démonstration.
2. Depuis le pied de page, ouvrir **Gestion des matchs de test** et créer un match dont le coup d’envoi est dans le futur.
3. Dans **Matchs**, saisir un pronostic. Dans **Mes ligues**, créer une ligue et partager son code d’invitation avec un autre joueur de test.
4. Retourner dans **Gestion des matchs de test** et valider le score final. Vérifier les points dans **Mes pronostics** et dans **Classement**.

Un score exact rapporte **150 points**, la bonne issue **100 points** et une mauvaise issue **0 point**.

## Documentation par module

- [Frontend Angular](frontend/README.md) pour les écrans, le proxy local et la compilation.
- [Backend Spring Boot](backend/README.md) pour la configuration des bases, les routes API et les limites de la version de démonstration.
