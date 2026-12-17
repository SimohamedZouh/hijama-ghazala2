---
trigger: always_on
description: Cadre du projet et méthode de travail étape par étape
---

# Méthode de travail

- Le site est construit en suivant `TASKS.md`, **une étape à la fois**, dans l'ordre. Ne jamais
  enchaîner deux étapes sans validation de Mohamed.
- Au début d'une étape : lire l'étape dans `TASKS.md`, puis les skills et les docs qu'elle cite,
  puis proposer un plan d'implémentation court (fichiers créés/modifiés) avant d'écrire du code.
- Pendant : petits changements vérifiables ; montrer le rendu (navigateur Antigravity) sur mobile
  375px et desktop 1280px pour toute partie visuelle.
- À la fin : `npm run lint` et `npm run build` sans erreur, cases cochées dans `TASKS.md`,
  entrée ajoutée dans « Journal », commit `étape N : ...`, puis **stop**.
- Ne jamais modifier `docs/` ni `.agents/` sans demande explicite.
- Ne pas ajouter de dépendance hors de la liste de l'étape 0 sans demander et justifier.
- Pas de backend, pas de base de données, pas de compte, pas de paiement en ligne.
- Expliquer en français ; le contenu du site est en arabe.
