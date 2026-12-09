# 🚀 Guide des Requêtes Postman (Démonstration Live)

**Préparation :**
Crée une "Collection" dans Postman nommée `WorldCup AWS`.
Ajoute les 6 requêtes suivantes à l'avance pour n'avoir qu'à cliquer sur "Send" pendant la vidéo.
L'URL de base est toujours : `http://35.180.242.141:8080/api`

---

### 1. Créer le match de la finale (Admin)
* **Méthode :** `POST`
* **URL :** `http://35.180.242.141:8080/api/matchs/creer-test`
* **Body (raw / JSON) :**
```json
{
  "equipeA": "France",
  "equipeB": "Brésil",
  "dateCoupDenvoi": "2026-12-15T21:00:00"
}
```

### 2. Inscrire le Joueur 1 (Kylian)
* **Méthode :** `POST`
* **URL :** `http://35.180.242.141:8080/api/utilisateurs/inscription`
* **Body (raw / JSON) :**
```json
{
  "pseudo": "Kylian",
  "password": "password123"
}
```

### 3. Inscrire le Joueur 2 (Antoine)
* **Méthode :** `POST`
* **URL :** `http://35.180.242.141:8080/api/utilisateurs/inscription`
* **Body (raw / JSON) :**
```json
{
  "pseudo": "Antoine",
  "password": "password123"
}
```

### 4. Pari du Joueur 1 (Kylian tente le score exact)
* **Méthode :** `POST`
* **URL :** `http://35.180.242.141:8080/api/pronostics`
* **Headers :** `X-User-Id: 1`
* **Body (raw / JSON) :**
```json
{
  "matchId": 1,
  "scorePreditA": 2,
  "scorePreditB": 1
}
```

### 5. Pari du Joueur 2 (Antoine tente la bonne issue)
* **Méthode :** `POST`
* **URL :** `http://35.180.242.141:8080/api/pronostics`
* **Headers :** `X-User-Id: 2`
* **Body (raw / JSON) :**
```json
{
  "matchId": 1,
  "scorePreditA": 1,
  "scorePreditB": 0
}
```

### 6. Fin du Match : Saisie du score final (Admin)
* **Méthode :** `PUT`
* **URL :** `http://35.180.242.141:8080/api/matchs/1/score`
* **Body (raw / JSON) :**
```json
{
  "scoreFinalA": 2,
  "scoreFinalB": 1
}
```

### 7. Vérification du Classement (Le Ballon d'Or)
* **Méthode :** `GET`
* **URL :** `http://35.180.242.141:8080/api/classements/general`
* **Body :** none
* **Headers :** (Supprimer ou décocher le `X-User-Id`)

**Résultat attendu :** Une liste JSON montrant Kylian en tête avec 150 points, et Antoine en second avec 100 points.