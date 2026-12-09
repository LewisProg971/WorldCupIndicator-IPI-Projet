# 🚀 Guide Complet de Déploiement : Spring Boot sur AWS EC2

Ce document récapitule toutes les étapes nécessaires pour déployer l'API "World Cup Indicator" (Spring Boot + MariaDB) sur une instance Amazon EC2 vierge (Amazon Linux 2023).

---

## 🛠️ ÉTAPE 1 : Préparation du Projet (En Local)

### 1. Configuration de la base de données

Dans `src/main/resources/application.properties`, configure la connexion vers la future MariaDB de production :

```properties
spring.datasource.url=jdbc:mariadb://localhost:3306/worldcupdb
spring.datasource.username=user
spring.datasource.password=mdp123
spring.datasource.driver-class-name=org.mariadb.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

### 2. Génération du livrable (.war)

Ouvre un terminal à la racine de ton projet local et compile l'application en ignorant les tests :

```bash
mvn clean package -DskipTests
```

*Le fichier `WorldCupIndicator-0.0.1-SNAPSHOT.war` est maintenant généré dans le dossier `target/`.*

---

## ☁️ ÉTAPE 2 : Configuration AWS (Console Web)

### 1. Créer l'instance EC2
* **OS :** Amazon Linux 2023
* **Type :** `t2.micro` (Éligible à l'offre gratuite)
* **Clé SSH :** Créer ou utiliser une paire de clés existante (ex : `crane_lewis.pem`) et la télécharger

### 2. Configurer le Pare-feu (Security Group)
* Dans l'onglet **Sécurité** de l'instance, modifier les règles entrantes (Inbound rules)
* Ajouter une règle pour autoriser le port de l'application :
    * **Type :** TCP personnalisé
    * **Port :** 8080
    * **Source :** Anywhere-IPv4 (`0.0.0.0/0`)
* *(Le port 22 pour SSH doit également être ouvert.)*

---

## 💻 ÉTAPE 3 : Connexion et Installation du Serveur (Terminal Local)

### 1. Connexion SSH

Ouvre un terminal dans le dossier où se trouve ta clé `.pem`.

*Sécurise la clé (obligatoire sur Windows/Linux) :*

```bash
chmod 400 crane_lewis.pem
```

*Connecte-toi à l'instance (remplacer l'IP par l'IP publique de l'EC2) :*

```bash
ssh -i "crane_lewis.pem" ec2-user@MON_IP_PUBLIQUE
```

### 2. Installation de l'environnement (Sur l'EC2)

Mets à jour le système et installe Java 21 ainsi que MariaDB :

```bash
sudo dnf update -y
sudo dnf install java-21-amazon-corretto-devel -y
sudo dnf install mariadb105-server -y
```

### 3. Nettoyage (Optionnel)

*Si un serveur Tomcat externe a été installé par erreur, il faut l'arrêter pour libérer le port 8080 :*

```bash
sudo systemctl stop tomcat10
sudo systemctl disable tomcat10
```

---

## 🗄️ ÉTAPE 4 : Configuration de MariaDB (Sur l'EC2)

### 1. Démarrage du service

```bash
sudo systemctl start mariadb
sudo systemctl enable mariadb
```

### 2. Création de la base et de l'utilisateur

Connecte-toi à la console MySQL en tant qu'administrateur système :

```bash
sudo mysql
```

Exécute les requêtes SQL suivantes pour créer la base et faire correspondre les identifiants avec ton `application.properties` :

```sql
CREATE DATABASE worldcupdb;
CREATE USER 'user'@'localhost' IDENTIFIED BY 'mdp123';
GRANT ALL PRIVILEGES ON worldcupdb.* TO 'user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## 🚀 ÉTAPE 5 : Transfert et Lancement en Production

### 1. Transférer le fichier WAR vers AWS

*Ouvre un nouveau terminal local (ne ferme pas la connexion SSH).*

Place-toi à la racine de ton projet Java et utilise `scp` pour envoyer le fichier :

```bash
scp -i "chemin/vers/crane_lewis.pem" target/WorldCupIndicator-0.0.1-SNAPSHOT.war ec2-user@MON_IP_PUBLIQUE:~
```

### 2. Lancer l'application (Sur l'EC2 via SSH)

Retourne sur ton terminal SSH. Vérifie que le fichier est bien là en tapant `ls`.

Lance l'application en arrière-plan pour qu'elle continue de tourner même si tu fermes ton terminal :

```bash
nohup java -jar WorldCupIndicator-0.0.1-SNAPSHOT.war > log.txt 2>&1 &
```

*Pour voir les logs et vérifier que l'application a bien démarré :*

```bash
tail -f log.txt
```

### 🎉 Le test final

L'API est maintenant en ligne ! Tu peux la tester depuis n'importe quel navigateur ou avec Postman :

👉 `http://MON_IP_PUBLIQUE:8080/api/matchs`

---

Te voilà paré. Tu as maintenant une trace écrite parfaite de tout ton travail de DevOps. Un grand bravo pour ta persévérance sur ce projet, tu as largement mérité ta place de titulaire pour ta soutenance ! 💪