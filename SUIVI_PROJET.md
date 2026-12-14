# SUIVI PROJET — Le Clos de Baron-sur-Odon (`leclosdebaronsurodon.com`)

> Document de passation et de pilotage destiné à l'agent de développement. Contient le récapitulatif de l'existant, la vérité terrain des hébergements, les anomalies identifiées dans le prototype et la feuille de route de mise en production.

**Dernière mise à jour :** 2026-12-06  
**Dépôt local :** `D:\Archive-mac\dev\leClos` (Eleventy 11ty v3 -> build statique `dist/`)  
**Domaine cible :** `https://www.leclosdebaronsurodon.com/` (Hébergement : **o2switch**)

---

## 1. Récapitulatif de ce qui a été réalisé

### 1.1. Prototype Front-End & Charte Graphique (`index.html` + `styles.css`)
- **Socle HTML5 / CSS3 sans dépendance JS** (`index.html` : 1 553 lignes ; `styles.css` : 1 974 lignes) :
  - Identité visuelle sur-mesure **Bleu Céladon de la Chouette** (`#78a6b0` / `#163f48`) & **Pierre de Caen** (`#faf7f2`), typographies *Cormorant Garamond* (titres) et *Plus Jakarta Sans* (corps), contrastes vérifiés WCAG 2.2 AA/AAA.
  - Emblème vectoriel SVG `<symbol id="owl-emblem">` + `logo-chouette.webp`.
  - **8 sections intégrées** :
    1. Hero éditorial + barre rapide de recherche de séjour (`#contenu-principal`).
    2. Présentation incarnée des hôtes Stéphanie & Cyril (`#vos-hotes`).
    3. Sélecteur interactif en pur CSS (boutons radio accessibles) des **3 gîtes** (*Le Ranch*, *L'Écrin*, *Le Cottage*) avec galeries photos et répartition des couchages (`#le-cottage`).
    4. Services exclusifs & conciergerie : courses E.Leclerc Drive d'Ifs récupérées et rangées gratuitement, petit-déjeuner, planches normandes, location vélos électriques Serial 1 & motos Harley-Davidson (`#attentions`).
    5. Localisation touristique (Caen 10-20 min, Plages du Débarquement / Ouistreham 25-30 min, Festyland 15 min) + preuves sociales vérifiées (`#autour-du-clos`).
    6. Maquette interactive CSS du tunnel de **réservation directe** avec comparatif tarifaire direct vs plateformes OTA (`#reservation`).
    7. FAQ accordéon native `<details>`/`<summary>` (`#faq`).
    8. Section Contact direct & accès routier/train/ferry (`#contact`) + Pied de page légal.

### 1.2. SEO Technique, GEO & Sécurité Serveur
- **`llms.txt`** : Fichier structuré à la racine pour l'indexation/citation par les moteurs IA (ChatGPT, Perplexity, Claude, Gemini, AI Overviews), lié dans le `<head>` via `<link rel="alternate" type="text/plain" href="llms.txt">`.
- **JSON-LD `Schema.org`** dans `index.html` : Graphe combinant `VacationRental` + `LodgingBusiness` (avec les 3 sous-unités `Accommodation`) et `FAQPage`.
- **`.htaccess.example`** : Configuration Apache / o2switch prête à l'emploi incluant :
  - Redirection 301 HTTP -> HTTPS et canonisation vers `www.leclosdebaronsurodon.com`.
  - Redirections 301 des anciennes URLs WordPress (`/cottage`, `/visites`, `/quoi-faire-a-proximite-du-gite`, `/mon-compte`) et purge des anciennes routes automatiques ConveyThis non traduites (`/en`, `/es`, `/de`).
  - En-têtes de sécurité HTTP (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`).

### 1.3. Environnement Agentique (`.agents/`)
- Sélection et installation propre (sans fichiers de test `evals/` ni métadonnées parasites) de **12 skills spécialisés** dans `.agents/skills/` :
  - **Contexte & Architecture** : `product-marketing`, `site-architecture`, `web-design-guidelines`
  - **Conversion & Éditorial** : `cro`, `copywriting`, `copy-editing`, `humanizer`
  - **SEO, Données Structurées & GEO** : `schema`, `seo-audit`, `ai-seo`
  - **Médias & Mesure** : `image`, `analytics`
- Création du contexte partagé `.agents/product-marketing.md` (v1) lu automatiquement par ces skills.

---

## 2. Vérité Terrain Métier (Données Vérifiées)

- **Exploitation** : *Le Clos de Baron-sur-Odon* — Stéphanie Pottier-Ragot & Cyril Ragot (dirigeants par ailleurs de la concession Harley-Davidson de Caen). Code APE `6820A`.
- **Adresse** : 1 ter route de Cheux, 14210 Baron-sur-Odon (Calvados, Normandie) — GPS `49.1328, -0.4792`.
- **Classement & Réputation** : Meublé de tourisme **4 étoiles** | **9,7/10** sur Booking.com (62 avis, dont **10/10 Accueil** et **9,9/10 Propreté**) | **4,8/5** sur Google.
- **Règles du domaine** : Arrivée `16h00–21h00`, départ `07h00–10h00`. Non-fumeur, animaux non admis, fêtes/EVG/EVJF interdits. Parking privé clos gratuit sur place, local fermé vélos/motos, jardin commun avec trampoline, portique/balançoire et ping-pong face aux chevaux du haras voisin (*Écuries de l'Odon*).

| Gîte | Réf. / Dossier photo actuel | Surface & Capacité | Configuration vérifiée (`Description.txt` & `llms.txt`) | Tarif direct affiché (prototype) |
| :--- | :--- | :--- | :--- | :--- |
| **Le Ranch** | Gîtes de France réf. `3627`<br>`photos/le ranch/` (10 JPG) | **55 m²** — Plain-pied<br>2 à **4 pers.** max | Pièce de vie repas + cuisine ouverte + salon avec canapé convertible (+2 couchages), 1 chambre (lit `160×200`), dressing, salle d'eau avec WC attenants. Appareil pierrade/raclette. Terrasse privative **23 m²** avec barbecue en dur. | Dès **145 € / nuit** |
| **L'Écrin** | Booking / Direct<br>`photos/logement-3/` (9 JPG) | **65 m²** — R+1<br>Jusqu'à **4 pers.** | Entrée privée, salon insonorisé, cuisine équipée (lave-vaisselle, four, lave-linge, sèche-linge, chaise haute), 2 chambres à l'étage (1 grand lit double + 2 lits simples, literie notée 9,6/10), salle d'eau douche à l'italienne, barrières sécurité bébé, terrasse privée + barbecue. | Dès **175 € / nuit** |
| **Le Cottage** | Gîtes de France réf. `3628`<br>`photos/le cottage/` (10 JPG) | **140 m²** — R+1<br>6 à **9 pers.** max | RDC : pièce de vie repas, cuisine ouverte, WC indépendant. Étage mansardé : grand salon, espace bar & babyfoot, 1 chambre 2 pers. (`160×200` + salle d'eau/WC attenants), 1 chambre familiale 4 pers. (`160×200` + lit superposé `80×190`), salle de bain avec **baignoire balnéo** & WC (+ couchages appoint salon). Terrasse & jardin privatifs **48 m²**. | Dès **215 € / nuit** |

*(Option **Privatisation Groupe** : réunion de 2 ou des 3 gîtes jusqu'à 260 m² cumulés / 12 à 15 voyageurs).*

---

## 3. Anomalies & Dettes Techniques Identifiées à Corriger

### 3.1. Incohérences Résiduelles « Mono-Gîte » dans `index.html`
Le prototype initial ayant été conçu autour du seul *Cottage* avant l'ajout du *Ranch* et de *L'Écrin*, plusieurs passages sont restés désynchronisés :
1. **`index.html:16` (`og:image`)** : Chemin relatif `photos/le%20cottage/gite_le_cottage_05.jpg` invalide pour Open Graph -> remplacer par une URL absolue `https://www.leclosdebaronsurodon.com/...`.
2. **`index.html:47` (JSON-LD `priceRange`)** : Indique `"240€ / nuit"` au lieu de refléter la fourchette des 3 gîtes (`"145€ - 215€+ / nuit"`).
3. **`index.html:94-95` & `107-112` (JSON-LD `amenityFeature` & `FAQPage`)** : Ne décrivent que *Le Cottage* et mentionnent des éléments absents de `photos/le cottage/Description.txt` (*poêle à granulés et cheminée*, *lit gigogne*) -> à vérifier auprès des propriétaires et aligner strictement sur le réel.
4. **`index.html:349` & `355` (Section Gîtes)** : L'ancre de section s'appelle encore `#le-cottage` (alors qu'elle présente les 3 gîtes — attention à conserver la compatibilité avec `.htaccess.example` L13 si renommée en `#les-gites`), et le texte annonce *"10 photographies par gîte"* alors que `photos/logement-3/` (*L'Écrin*) n'en compte que **9**.
5. **`index.html:1028-1048` (Calendrier de réservation)** : Les cases du calendrier affichent toutes `240 €` en dur, même lorsque l'utilisateur coche *Le Ranch* (145 €) ou *L'Écrin* (175 €).
6. **`index.html:1437`, `1483`, `1520` & `1528` (Contact & Footer)** : Affichent encore *"Adresse du Cottage"*, *"Question sur le Cottage"* et *"Maison de vacances indépendante classée 4 étoiles de 140 m²"* au lieu de présenter le Domaine et ses 3 gîtes.

### 3.2. Dette Médias & Performance
- **Noms de dossiers avec espaces et nommage provisoire** : `photos/le cottage/`, `photos/le ranch/` et `photos/logement-3/` -> normaliser en `photos/le-cottage/`, `photos/le-ranch/` et `photos/l-ecrin/` (sans espaces ni `%20`).
- **Poids des images** : 29 fichiers `.jpg` bruts totalisant ~4 Mo (jusqu'à 320 Ko pour `gite_le_cottage_06.jpg`). Convertir en **WebP** (avec tailles `srcset` adaptées mobile/desktop) pour garantir un LCP < 2,5 s sur réseau 4G.

### 3.3. Dette Fonctionnelle & Conformité Légale
- **Formulaires inactifs** : Les 3 formulaires (`index.html:234`, `982`, `1461`) soumettent vers des ancres `#reservation` / `#contact` sans traitement backend.
- **Pages légales obligatoires absentes** (`index.html:1538-1541`) :
  - Mentions légales (LCEN : SIRET, éditeur, directeur de publication, hébergeur o2switch).
  - CGV de location saisonnière meublé de tourisme 4★ (acompte/arrhes, solde, dépôt de garantie, taxe de séjour Calvados, annulation J-14, exclusion art. L221-28 12° Code de la consommation).
  - Coordonnées de l'entité de **Médiation Tourisme et Voyage (MTV)** (obligation légale en B2C).
  - Politique de confidentialité RGPD (traitement des données du formulaire de contact/réservation).
- **Fichiers SEO racine manquants** : `robots.txt` (autorisant les crawlers classiques + bots IA citants et référençant `sitemap.xml` / `llms.txt`), `sitemap.xml`, `.gitignore`.

---

## 4. Arbitrages & Informations Propriétaires à Recueillir

### 4.1. Données Bloquantes à Demander à Stéphanie & Cyril
- [ ] **Numéro SIRET** exact de l'exploitation (*Stéphanie Pottier-Ragot*).
- [ ] **Numéro(s) de téléphone / WhatsApp** à afficher publiquement (`index.html:1430`).
- [ ] **Validation de la grille tarifaire exacte** par gîte et par saison (basse/moyenne/haute saison, minimum de nuits, frais de ménage éventuels, taxe de séjour exacte par adulte/nuit, tarif privatisation des 3 gîtes).
- [ ] **Vérification d'équipements du Cottage** : confirmer ou retirer la mention *"poêle à granulés / cheminée"* et la capacité maximale exacte assurée (6, 8 ou 9 couchages).
- [ ] **Photos paysage HD pour L'Écrin** (min. 1600 px de large) pour remplacer le Hero triptyque provisoire (les 9 photos actuelles sont en portrait `675×900`).
- [ ] **Adhésion au médiateur de la consommation** (MTV ou autre médiateur agréé CECMC).

### 4.2. Arbitrages Techniques à Trancher avec Cédric
1. **Architecture du parcours de réservation directe** :
   - *Option A (Recommandée si Channel Manager existant type Beds24, Smoobu, Amenitiz, Elloha)* : Intégrer leur moteur/widget ou redirection profonde synchronisée temps réel avec Booking.com, Airbnb et Gîtes de France (zéro risque de surréservation / *overbooking*).
   - *Option B (Sans Channel Manager)* : Synchronisation lecture seule des flux **iCal** (Booking / Gîtes de France) via un léger script PHP mis en cache sur o2switch pour afficher les vraies disponibilités + formulaire de **demande de réservation directe** par e-mail SMTP avec confirmation humaine sous 24h.
2. **Architecture des pages (Mono-page vs Multi-pages statiques)** :
   - Conserver une page d'accueil Domaine ultra-performante, et évaluer via le skill `site-architecture` l'intérêt de créer 3 sous-pages dédiées (`/gite-le-ranch/`, `/gite-l-ecrin/`, `/gite-le-cottage/`) + `/privatisation-groupe/` + `/mentions-legales-cgv/` pour capter des intentions SEO distinctes (*gîte romantique 2 personnes Caen* vs *grand gîte 9-15 personnes Normandie*) sans alourdir le DOM initial de 93 Ko.

---

## 5. Backlog Priorisé pour l'Agent de Dev

### Phase P0 — Assainissement du Prototype & Hygiène du Dépôt
- [ ] Créer `.gitignore` (ignorer `.DS_Store`, fichiers temporaires OS/IDE, éventuels `.env` PHP).
- [ ] Renommer proprement les dossiers photos (`le-cottage`, `le-ranch`, `l-ecrin`), convertir les 29 JPG en WebP optimisés et mettre à jour toutes les références dans `index.html` et `llms.txt`.
- [ ] Corriger les 6 incohérences « mono-gîte » recensées en section 3.1 (`og:image` absolue, JSON-LD `priceRange` & `FAQPage`, libellés Contact/Footer, calendrier).
- [ ] Ajouter `robots.txt` et `sitemap.xml` à la racine.

### Phase P1 — Fonctionnel (Contact, Disponibilités & Légal)
- [ ] Implémenter l'envoi sécurisé du formulaire de contact (et de demande de séjour selon l'arbitrage 4.2) compatible hébergement o2switch (PHP + validation + anti-spam + mise à jour CSP dans `.htaccess.example`).
- [ ] Créer la page dédiée `mentions-legales-cgv.html` (LCEN, CGV location saisonnière, RGPD, Médiation) et relier les liens du footer.
- [ ] Injecter les données propriétaires dès réception (SIRET, téléphone/WhatsApp, tarifs saisonniers validés).

### Phase P2 — Croissance SEO / GEO & Clientèle Internationale
- [ ] Arbitrer et déployer le découpage multi-pages par gîte si validé (`site-architecture` + `schema` + redirections `.htaccess`).
- [ ] Créer une version anglaise humaine ciblée (`/en/`) pour la clientèle britannique (ferry Ouistreham à 25 min & tourisme Plages du Débarquement) avec balises `hreflang="fr"` / `hreflang="en"` et retrait de la règle de blocage `/en` dans `.htaccess`.
- [ ] Configurer un suivi analytics sans cookie (ex. Plausible ou Matomo exempté CNIL) sur les événements clés (`analytics`).

---

## 6. Journal des Modifications (Changelog Projet)
- **2026-12-12 (Branche `feat/en-i18n`)** : Déploiement de l'architecture multilingue Eleventy i18n (`FR` + `EN`) et enrichissement de `/sejours/` :
  - **Architecture i18n** : `EleventyI18nPlugin`, `src/_data/locales.json`, `src/_data/i18n.json`, sélecteur `FR / EN` dans le header, balises `hreflang` bidirectionnelles + `x-default` via `translationKey`, `og:locale` et JSON-LD `inLanguage` dynamiques.
  - **Version anglaise complète (`/en/`, 18 pages)** : Accueil (`/en/`), 3 fiches gîtes (`/en/cottages/...`), `/en/concierge-services/`, `/en/around-le-clos/`, `/en/booking/`, `/en/contact/`, `/en/stays/` + 6 guides, et pages légales (`/en/legal-notice/`, `/en/terms/` avec primauté du texte français, `/en/privacy-policy/`). Adaptation culturelle (retrait ANCV, focus ferry Ouistreham).
  - **Nouveaux guides evergreen (FR + EN)** : *Gîte proche ferry d'Ouistreham* (`/sejours/gite-proche-ferry-ouistreham-caen/`) et *Privatisation groupe 10–15 pers.* (`/sejours/privatisation-groupe-normandie-caen/`).
  - **Backend, SEO & Audit** : `src/api/contact.php` bilingue (`lang=fr|en`), `src/assets/js/main.js` localisé, `sitemap.xml` avec `xhtml:link rel="alternate"`, levée de la redirection 301 `/en/` dans `src/.htaccess.example` (conservation de la 301 pour `/es/` et `/de/`), et extension de `scripts/audit-dist.mjs` (36 pages HTML + `hreflang` + `og:locale`, 0 erreur).
- **2026-12-07 (PR `content/humanisation-globale`)** : Passe éditoriale et UI/UX globale sur l'ensemble du site :
  - Humanisation complète des textes (suppression des tournures IA, des tirets cadratins `—`, du jargon « OTA » et des comparatifs de tarifs plateformes, des mentions de durées imposées « 2 à 4 jours / 2 ou 3 nuits »).
  - Cohérence métier : remplacement de *Le Cottage* par *L'Écrin* dans le guide amoureux, clarification de la nécessité d'un véhicule (Côte 112 à pied ou en quelques minutes en voiture, location en gare de Caen), suppression de `Code APE 6820A` du footer et des mentions légales, redirection 301 `/llm.txt -> /llms.txt` dans `.htaccess.example`.
  - Médias & UI : remplacement de la photo « cave à vin » des courses E.Leclerc Drive par un panier de fruits et légumes (`panier-courses.webp`), suppression des bordures verticales épaisses sur `.local-addresses-box` et `.hosts-quote`, alignement des boutons sur les cartes séjours, alignement des blocs `.review-translation` via CSS Subgrid, test de la teinte exacte du logo (`#78a6b0`, contraste 5,5:1 WCAG AA) sur les boutons `.guides-grid .btn-primary`.
- **2026-12-06 (PR `feat/heroes-interieurs`)** : Déploiement du système de **Heroes intérieurs unifiés** : Hero Gîte (~44vh avec carte tarif direct glassmorphism + bouton *« Voir les X photos »* connecté à la lightbox) sur les 3 fiches (`/gites/le-cottage/`, `/gites/le-ranch/`, `/gites/l-ecrin/`), et Hero Éditorial compact (~34vh) sur `/conciergerie-services/`, `/autour-du-clos/`, `/sejours/` et les 4 guides de séjour.
- **2026-12-06 (PR `feat/hero-immersif`)** : Refonte du Hero de la page d'accueil en **Hero photographique plein cadre** (`hero.webp` converti en vrai WebP 1014×768), scrim directionnel WCAG 2.2 AA, bandeau de réservation en **glassmorphism** (fond translucide densifié au survol/focus, contraste texte 100 % préservé) et **3 vignettes d'ambiance en chevauchement** (Option B) permettant de basculer la grande photo du Hero.
- **2026-12-06** : Refactorisation complète du prototype mono-page en **site multi-pages statique de production (Eleventy 11ty v3 -> `dist/`)** :
  - **16 pages générées** : Accueil (`/`), 3 fiches gîtes (`/gites/le-cottage/`, `/gites/le-ranch/`, `/gites/l-ecrin/`), `/conciergerie-services/`, `/autour-du-clos/`, `/reservation/` (stepper 3 étapes + devis dynamique JS), `/contact/` (+ `src/api/contact.php` sécurisé o2switch), 3 pages légales (`/mentions-legales/`, `/cgv/`, `/politique-confidentialite/`), et la rubrique `/sejours/` + 4 guides piliers SEO/GEO.
  - **Médias & Polices** : conversion des 29 JPG en WebP optimisés (`3,82 Mo -> 2,11 Mo`, -45 %) dans `src/assets/photos/{le-cottage,le-ranch,l-ecrin}/` avec dimensions `photosMeta.json` (`CLS = 0`) ; auto-hébergement des 14 fichiers `.woff2` (*Cormorant Garamond* & *Plus Jakarta Sans*, zéro Google Fonts).
  - **WCAG 2.2 AA & Nettoyage pré-prod** : suppression de tous les artefacts de maquette (`Maquette Visuelle HTML/CSS`, `Prototype visuel`, `Description provisoire`, `test-injection-audit.html`), correction des contrastes `.cal-day.is-booked` et boutons sur `.section-forest`, centralisation de toutes les données dans `src/_data/site.json`, pré-câblage Matomo sans cookies.
  - **SEO & GEO** : URLs absolues HTTPS partout (`og:image`, JSON-LD `VacationRental`, `Article`, `FAQPage`, `BreadcrumbList`), `robots.txt`, `sitemap.xml`, `llms.txt` v2, `.htaccess.example` mis à jour (redirections 301 multi-pages, CSP stricte sans Google Fonts, cache WebP/woff2). Audit automatisé `npm run audit` : 0 erreur.
- **2026-12-02** : Initialisation du dépôt Git (`4b6e39e`), import du prototype HTML/CSS/photos/`llms.txt`/`.htaccess.example`, configuration de `.agents/skills/` (12 skills), création de `AGENTS.md`, `SUIVI_PROJET.md`, `.agents/product-marketing.md` et mise à jour de `README.md`.
