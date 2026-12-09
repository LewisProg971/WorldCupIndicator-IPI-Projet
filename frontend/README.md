# World Cup Indicator · Frontend Angular

Interface en français pour consulter les rencontres, pronostiquer les scores et jouer en ligue. Le frontend utilise Angular 21, le routeur Angular et un client HTTP typé pour appeler l’API Spring Boot.

## Démarrage local

Installer Node.js 24 avec npm et démarrer [le backend](../backend/README.md#démarrage-local). Depuis le dossier `frontend/` :

```sh
npm ci
npm start
```

Ouvrir [l’interface sur le port 4200](http://localhost:4200). Les requêtes `/api/**` passent par le proxy défini dans [proxy.conf.json](proxy.conf.json), qui cible `http://localhost:8080`. Si le port ou l’hôte du backend change, modifier cette cible et relancer Angular.

Le serveur de développement utilise la version WebAssembly de Rollup pour fonctionner sur le poste Windows où le module natif est bloqué.

## Écrans

| Route | Fonction |
| --- | --- |
| `/` | Filtrer les matchs, consulter les résultats et pronostiquer les rencontres encore ouvertes |
| `/joueur` | Créer un compte, ouvrir une session de démonstration par identifiant ou la fermer |
| `/pronostics` | Consulter ses pronostics, les scores finaux et les points attribués |
| `/ligues` | Créer une ligue, afficher son code d’invitation ou rejoindre une ligue |
| `/classement` | Afficher le classement général ou celui d’une de ses ligues |
| `/gestion` | Créer un match de test et saisir son score final en mode développement |

Le navigateur conserve la session de démonstration dans le stockage local. Les requêtes qui exigent un identifiant utilisent l’en-tête `X-User-Id`. Après avoir redémarré le backend avec H2, fermer la session du navigateur et créer un compte dans la nouvelle base.

## Organisation du code

| Fichier | Rôle |
| --- | --- |
| [src/main.ts](src/main.ts) | Démarrage de l’application, routes et locale française |
| [src/app/app.ts](src/app/app.ts) | Navigation et structure commune |
| [src/app/dashboard.ts](src/app/dashboard.ts) et [son template](src/app/dashboard.html) | Écrans, formulaires et états d’affichage |
| [src/app/api.ts](src/app/api.ts) | Modèles TypeScript, requêtes REST et session locale |
| [src/styles.css](src/styles.css) | Styles et adaptation aux écrans mobiles |

## Compilation

Depuis `frontend/`, lancer `npm run build`. Les fichiers statiques sont générés dans `dist/world-cup-indicator/browser/`.

Pour servir le build, configurer le serveur HTTP pour envoyer les requêtes `/api/**` à Spring Boot et servir `index.html` lors d’un accès direct à une route Angular. Le proxy de développement s’applique à `npm start`.

Pour tester le parcours complet, suivre le [guide à la racine](../README.md#parcours-de-démonstration).
