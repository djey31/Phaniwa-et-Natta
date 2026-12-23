# Invitation de mariage — Phaniwa Zié & Natta

Site statique en français, responsive, vert printemps et blanc. Un écran d’accueil P & N ouvre le faire-part au clic sur « Voir l’invitation ». Aucun serveur, abonnement, API ou installation de dépendances n’est nécessaire.

## Déploiement sur GitHub Pages

1. Décompresser l’archive.
2. Sur GitHub, créer un dépôt, par exemple `Phaniwa-et-Natta`.
3. Dans le dépôt, transférer **le contenu** du dossier `invitation-phaniwa-natta`, et non le dossier parent. `index.html`, `style.css`, `script.js`, `mariage.ics` et le dossier `assets` doivent se trouver à la racine.
4. Dans **Settings → Pages**, choisir **Deploy from a branch**, puis `main` et `/ (root)`, et enregistrer avec **Save**.
5. GitHub indiquera l’adresse de la page, généralement `https://VOTRE-PSEUDO.github.io/Phaniwa-et-Natta/`.

Pour un aperçu local, ouvrir `index.html` dans le navigateur (ou servir le dossier avec un petit serveur HTTP local). Le partage de lien nécessite un contexte sécurisé (HTTPS ou localhost) suivant le navigateur.

## Mettre à jour un dépôt déjà publié

Remplacer les fichiers `index.html`, `style.css`, `script.js` et `mariage.ics` ainsi que le contenu du dossier `assets` par ceux de la nouvelle archive. Ajouter `assets/images/uniforme.jpg`. Supprimer l’ancien fichier `assets/images/affiche.webp` du dépôt pour qu’il ne reste plus accessible par son ancienne adresse. Il n’est pas nécessaire de modifier les paramètres GitHub Pages.

## Fichiers

- `index.html` : contenu, coordonnées, programme et liens.
- `style.css` : design, polices locales, adaptations mobiles. Les couleurs principales se trouvent dans `:root`.
- `script.js` : compte à rebours en heure d’Odienné (UTC+0), ouverture de l’invitation, partage et confirmation par WhatsApp.
- `mariage.ics` : les quatre rendez-vous à importer dans un calendrier.
- `assets/images/` : portrait original de Phaniwa, portrait de Natta retouché par IA, ornements floraux et alliances générés pour le site, et photo du pagne fournie.
- `assets/fonts/` : polices locales Cormorant Garamond et Jost (licences SIL Open Font License incluses).

## À vérifier avant publication

- Confirmer que le premier numéro de renseignements (+225 07 48 31 45 12) peut recevoir les confirmations par WhatsApp. Le remplacer dans `script.js` si nécessaire. Les réponses ne sont pas collectées par GitHub Pages : chaque invité envoie lui-même le message dans WhatsApp.
- Vérifier l’emplacement exact de la mosquée. Le lien est une **recherche** Google Maps basée sur le libellé de l’affiche, pas un point géographique vérifié.
- L’heure de la danse du 30 janvier n’apparaît pas sur le faire-part. Elle reste volontairement à préciser. Les adresses du domicile ne sont pas inventées.
- Le vert printemps et le blanc sont uniquement la palette graphique du faire-part, et aucun code vestimentaire n’est indiqué.
- Obtenir l’accord du couple pour publier les portraits et numéros de téléphone. Toute invitation hébergée sur un GitHub Pages public sera accessible aux personnes ayant le lien. La balise `noindex` demande aux moteurs de ne pas indexer la page mais ne constitue pas un contrôle d’accès.
- Le téléchargement du calendrier contient les horaires de début, sans heure de fin inventée, et les événements sans horaire des 26 et 30 janvier. Le compte à rebours vise le mariage religieux du 28 janvier. Les choix de confirmation restent ceux des 28 et 30 janvier, la mise en chambre n’étant pas indiquée comme ouverte à tous les invités.

Pour déplacer les dates, modifier `index.html`, le fuseau/date dans `script.js` et les événements dans `mariage.ics`.
