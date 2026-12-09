# 🎬 Script de Présentation : World Cup Indicator

**Durée estimée :** 5 à 8 minutes.
**Conseil :** Garde Postman, ton IDE (IntelliJ) et ton navigateur (sur la console AWS) ouverts avant de lancer l'enregistrement.

---

## 1. Introduction (30 secondes)
* **Toi :** "Bonjour, je vous présente aujourd'hui mon projet 'World Cup Indicator', une API REST développée sous Spring Boot pour la FIFA. L'objectif est de gérer des pronostics de matchs de football, avec un système de calcul de points automatisé. Ce projet est entièrement déployé en production sur AWS."

## 2. Choix Architecturaux et Code (1min 30s)
*(Affiche ton IDE avec le code source)*
* **L'Architecture :** "J'ai structuré mon application selon le pattern classique MVC (Modèle-Vue-Contrôleur) avec Spring Boot."
* **La Base de données :** "J'utilise Spring Data JPA pour mapper mes entités Java vers ma base de données relationnelle. Au départ, j'ai utilisé H2 pour le développement, mais pour la production, je suis passé sur MariaDB."
* **Le Moteur de Points :** *(Montre la méthode `calculerPoints` dans ton Service)* "Le cœur du projet est ici. C'est le moteur de points. L'API calcule automatiquement 150 points pour un score exact, 100 points pour la bonne issue, et 0 sinon. Ce calcul se déclenche de manière autonome dès qu'un administrateur clôture un match."

## 3. Le Déploiement AWS (1min 30s)
*(Affiche ton navigateur sur la console AWS EC2)*
* **Le Serveur :** "L'application ne tourne plus en local. Elle est hébergée sur cette instance Amazon EC2 sous Linux. J'ai installé Java 21 et MariaDB directement sur la machine."
* **Le Format :** "J'ai compilé mon projet sous forme de fichier `.war` exécutable, ce qui permet d'utiliser le serveur Tomcat intégré à Spring Boot tout en restant conforme au cahier des charges."
* **La Sécurité :** "J'ai configuré les Security Groups d'AWS pour ouvrir le port `8080` au public. L'API est donc requêtable depuis le monde entier via l'adresse IP publique que vous voyez ici : `35.180.242.141`."

## 4. Démonstration Live avec Postman (3 à 4 minutes)
*(Ouvre Postman)*
* **Étape 1 : Le Match.** "Nous allons créer un match de test entre la France et le Brésil." *(Exécute la requête de création de match).*
* **Étape 2 : Les Joueurs.** "Ensuite, j'inscris deux supporters : Kylian et Antoine." *(Exécute les deux requêtes d'inscription).*
* **Étape 3 : Les Paris.** "Kylian va pronostiquer un 2-1 pour la France. Antoine va assurer en pronostiquant une victoire 1-0 pour la France." *(Montre bien comment tu passes l'ID du joueur dans les Headers et exécute les requêtes).*
* **Étape 4 : Le Coup de sifflet.** "Le match est terminé. En tant qu'administrateur, je valide le score final : la France gagne 2-1." *(Exécute le PUT du score).*
* **Étape 5 : Le Résultat.** "Maintenant, appelons le classement général. Comme vous pouvez le voir, Kylian a 150 points car il a le score exact, et Antoine a 100 points pour avoir trouvé la bonne issue."

## 5. Conclusion (30 secondes)
* **Toi :** "Pour conclure, l'API est robuste, le calcul métier est isolé et automatisé, et le déploiement Cloud sur AWS est pleinement fonctionnel. Merci de votre attention !"