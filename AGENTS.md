# AGENTS.md — Règles Projet : Le Clos de Baron-sur-Odon

Ce fichier définit les règles techniques, éditoriales et métier obligatoires pour tout agent intervenant sur le dépôt `leClos` (`https://www.leclosdebaronsurodon.com/`).

## 1. Sources de Vérité à Consulter Avant Toute Action
1. **`SUIVI_PROJET.md`** : État des lieux technique, vérité terrain des 3 gîtes, anomalies recensées (`fichier:ligne`), arbitrages ouverts et backlog priorisé.
2. **`.agents/product-marketing.md`** : Positionnement, cibles, arguments de conversion directe, ton éditorial et preuves sociales (lu automatiquement par les skills de `.agents/skills/`).
3. **`photos/*/Description.txt` & `llms.txt`** : Descriptifs factuels de référence des 3 hébergements (*Le Ranch* réf. 3627, *L'Écrin*, *Le Cottage* réf. 3628).

## 2. Contraintes d'Architecture & Stack (KISS / YAGNI / o2switch)
- **Hébergement cible** : Mutualisé Apache **o2switch** (HTTPS forcé, `.htaccess`).
- **Sobriété technique** : Privilégier du HTML5 sémantique, CSS3 moderne (variables CSS existantes dans `styles.css`) et JavaScript Vanilla minimaliste uniquement là où le CSS natif ne suffit pas (ex. calcul dynamique de devis, fetch de disponibilités iCal, validation formulaire).
- **Interdiction de sur-ingénierie** : Ne pas introduire de framework lourd (Next.js SSR, React SPA, Tailwind en doublon de `styles.css`) sans décision explicite et validée de l'utilisateur.
- **Performance (Core Web Vitals)** : Le site étant très visuel (galeries de 3 gîtes), chaque image ajoutée ou modifiée doit préserver le LCP (< 2,5 s mobile) et le CLS (< 0,1) : dimensions `width`/`height` explicites, `fetchpriority="high"` uniquement sur l'image Hero LCP, `loading="lazy"` + `decoding="async"` sous la ligne de flottaison, formats WebP/AVIF et chemins de fichiers **sans espaces**.

## 3. Accessibilité (WCAG 2.2 AA Minimum) & Sécurité
- Maintenir les ratios de contraste vérifiés de la palette **Bleu Céladon & Pierre de Caen** définie dans `:root` (`styles.css`).
- Conserver la navigation clavier complète (`skip-link`, `:focus-visible`, labels explicites sur tous les champs, `autocomplete` HTML standard, respect de `prefers-reduced-motion`).
- Tout traitement serveur futur sur o2switch (formulaire de contact ou pré-réservation PHP/SMTP) doit inclure : validation serveur stricte, protection anti-spam sans friction excessive (honeypot + rate-limiting ou Turnstile), protection CSRF, échappement HTML et compatibilité avec la `Content-Security-Policy` de `.htaccess.example`.

## 4. Intégrité Factuelle & Cohérence Métier (Zéro Invention)
- **Trois gîtes distincts** : Le domaine comprend **3 maisons indépendantes** (*Le Ranch* 55 m², *L'Écrin* 65 m², *Le Cottage* 140 m²) et une option de privatisation groupe. Ne jamais réduire le domaine au seul *Cottage* dans les métadonnées, le pied de page ou le JSON-LD.
- **Zéro invention d'équipement, de tarif ou de mention légale** : Ne jamais inventer un numéro SIRET, un numéro de téléphone, un équipement non vérifié dans `Description.txt` / `llms.txt`, ni un avis client fictif. Signaler explicitement toute donnée propriétaire manquante.
- **Ton éditorial** : Authentique, chaleureux, sobre et incarné (*Stéphanie & Cyril*). Passer les textes finaux au crible du skill `humanizer` pour bannir les tournures artificielles générées par IA.

## 5. Maintien du Suivi
- À chaque livraison significative (correction d'anomalie, ajout de page, branchement formulaire/réservation, optimisation médias), mettre à jour l'état d'avancement et le journal des modifications dans `SUIVI_PROJET.md`.

## 6. Workflow Git & Pull Requests (Obligatoire)
- **Interdiction absolue de pusher directement sur `main`** (ni de fusionner soi-même sans validation humaine explicite).
- **Approbation obligatoire avant tout `git push`** : ne jamais pousser une branche ni créer/mettre à jour une Pull Request sans accord explicite de l'utilisateur après revue locale.
- Pour chaque évolution, correction ou refactorisation :
  1. Créer une branche dédiée depuis `main` (ex. `feat/...`, `fix/...`, `chore/...`) et travailler localement (`npm run build && npm run audit`).
  2. Présenter les changements à l'utilisateur et **attendre son approbation explicite** avant d'exécuter `git commit` / `git push -u origin <branche>` et `gh pr create`.
  3. Attendre ensuite la revue et le merge de la Pull Request par l'utilisateur.

