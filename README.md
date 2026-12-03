# gymger.app

Site vitrine de Gymger : du HTML statique, sans outil de build, sans cookie et sans ressource externe (les polices et les images sont servies par le site).

## Contenu

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page d'accueil |
| `support.html` | Assistance (reprise de `elevy-ios/docs/support.html`) |
| `confidentialite.html` | Politique de confidentialité (reprise de `elevy-ios/docs/privacy-policy.html`) |
| `conditions.html` | Conditions d'utilisation et d'abonnement |
| `mentions-legales.html` | Mentions légales |
| `404.html` | Page introuvable (utilisée automatiquement par GitHub Pages) |
| `assets/style.css` | Styles communs, couleurs de l'app |
| `assets/fonctions.css`, `assets/fonctions.js` | Section « Fonctions » animée : téléphone fixe dont l'écran change au défilement |
| `assets/fil.css`, `assets/img/fil-*.webp` | Section « Fil d'actualité » : vraies publications (captures assemblées) qui défilent en boucle dans un iPhone, avec arrêt en haut de chaque publication |
| `assets/site.js` | Bouton App Store flottant en bas à gauche, affiché quand celui de l'accroche sort de l'écran |
| `assets/fonts/` | Anton, Manrope, Outfit (licence SIL OFL 1.1), réduites aux caractères latins |
| `assets/img/` | Logo, icônes, captures d'écran, image de partage `og-image.jpg` (1200×630) |
| `CNAME` | Domaine `gymger.app` pour GitHub Pages |
| `.well-known/apple-app-site-association` | Liens de profil `gymger.app/@pseudo` ouverts dans l'app |

Voir le site en local :

```bash
python3 -m http.server 8642 --directory ~/Developer/gymger-site
```

puis ouvrir http://127.0.0.1:8642.

## À compléter avant la mise en ligne

1. **Mentions légales** : statut et SIRET, adresse postale, téléphone (surlignés en jaune dans `mentions-legales.html`). Ce sont aussi les coordonnées de commerçant demandées par le DSA.
2. **Lien App Store** : fait le 2026-12-03, https://apps.apple.com/fr/app/gymger/id6821023599 (3 boutons + bannière Safari `apple-itunes-app`).
3. **Badge App Store** : le bouton noir actuel est une imitation. Télécharger le badge officiel français sur https://developer.apple.com/fr/app-store/marketing/guidelines/ et le mettre à la place (Apple demande de ne pas le modifier).
4. **Relire `conditions.html`**, de préférence par une personne compétente en droit.

## En ligne : gymger.app (GitHub Pages, gratuit)

Décidé le 2026-12-03 : le site principal est **gymger.app** ; **gymger.fr** renvoie vers gymger.app. Les adresses e-mail restent `@gymger.fr`.

- Ce dossier = dépôt public `gaelc31/gymger-site`, publié par GitHub Pages (branche `main`, racine), domaine `gymger.app` (fichier `CNAME`).
- `~/Developer/gymger-fr-redirect` = dépôt public `gaelc31/gymger-fr-redirect`, domaine `gymger.fr` : renvoie chaque page vers la même page sur gymger.app.
- Mettre à jour le site : modifier les fichiers ici, puis `git commit` et `git push` ; GitHub republie en une minute environ. Penser à changer le `?v=` des fichiers CSS/JS modifiés pour que les navigateurs ne gardent pas l'ancienne version.

DNS chez OVH (zone de chaque domaine) :
- **gymger.app** : supprimer les `A` et `AAAA` de la page de parking ; ajouter 4 `A` sur le domaine nu : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` ; ajouter `CNAME` `www` → `gaelc31.github.io.`
- **gymger.fr** : pareil, **sans toucher** aux `MX`, aux `TXT` (Brevo, SPF, DMARC) ni aux `CNAME` DKIM `brevo1._domainkey` et `brevo2._domainkey`.
- Ensuite, dans chaque dépôt : Settings → Pages → cocher « Enforce HTTPS » dès que GitHub l'autorise (certificat délivré, en général moins d'une heure).

Liens de profil de l'app : `gymger.app/@pseudo` (bouton « Partager le profil »).
- `.well-known/apple-app-site-association` : dit à iOS que ces liens ouvrent Gymger (Team ID 4BDH97842P, chemins `/@*`). `.nojekyll` est indispensable pour que Pages publie `.well-known`.
- `404.html` : sur `/@pseudo` (sans l'app, ou sur ordinateur), page « @pseudo est sur Gymger » avec le bouton App Store ; sinon, page introuvable.
- Contrôle une fois en ligne : https://app-site-association.cdn-apple.com/a/v1/gymger.app doit renvoyer le fichier (le cache d'Apple peut mettre un jour).
- `~/Developer/gymger-app-redirect` n'est plus utilisé (remplacé par ce site).

## Après la mise en ligne

- Dans App Store Connect : URL de la politique de confidentialité → `https://gymger.app/confidentialite.html` (modifiable à tout moment) ; URL d'assistance → `https://gymger.app/support.html` et URL marketing → `https://gymger.app` (avec la prochaine version).
- Dans l'app (`Elevy/Services/AccountService.swift`) : remplacer les liens `gaelc31.github.io/elevy-legal/...` par les adresses gymger.app, pour la prochaine version.
- Garder le dépôt `elevy-legal` en ligne tant que des versions de l'app y renvoient.
- Toute modification de la politique ou de l'assistance se fait désormais ici **et** dans `elevy-ios/docs/` tant que l'app pointe vers `elevy-legal`.
