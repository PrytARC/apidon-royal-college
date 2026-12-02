# Site d'Apidon Royal College

Site statique (HTML, CSS, JavaScript), hébergé sur Cloudflare Pages. Aucune étape de compilation.

## Structure
- `*.html` : les pages. `css/<page>.css` et `js/<page>-N.js` : le style et le script propres à chaque page.
- `css/theme.css` : couche de design commune (couleurs, boutons, contrastes). Chargée en dernier.
- `js/site.js` : bouton retour et bandeau de consentement (Microsoft Clarity ne se charge qu'après accord).
- `js/chatbot.js` : assistant à réponses préécrites (aucune IA, aucune clé).
- `documents/` : PDF des frais, fournitures, dossier. `images/` : photos en WebP avec JPG de secours.
- `_headers` : sécurité (HSTS, CSP) et durées de cache. `_redirects` : redirection du favicon.

## Mises à jour courantes
- **Actualité** : dans `actualites.html`, dupliquer un bloc `<article class="news-item">` et le placer en tête de `.news-list`.
- **Numéro de téléphone** : un seul numéro, +226 65 58 52 09. Le remplacer dans toutes les pages, dans `js/chatbot.js` et dans les JSON-LD.
- **Frais** : tableau de la page `admissions.html` (section `#frais`) et PDF du dossier `documents/`.
- **Formulaire de contact** : envoyé à Formspree (`js/contact-1.js`). Un message de secours renvoie vers WhatsApp et l'e-mail.
- **Nouvelle image** : ajouter la version `.webp` et la version `.jpg`, avec `width` et `height` dans la balise.

## À régler dans Cloudflare
- Redirection permanente du domaine sans `www` vers `www.apidonroyalcollege.com` (règle de redirection).
- Plafond ou suppression de toute clé API inutilisée.
