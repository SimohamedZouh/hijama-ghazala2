# AGENTS.md — Site du مركز أبو أويس للحجامة والطب البديل

## Le projet
Site vitrine en arabe (RTL), mobile d'abord, pour un centre de hijama et de médecine naturelle
à Ourika (Boumia), Maroc. Objectifs v1 :
1. Présenter le centre et son propriétaire (أبو أويس, 10 ans d'expérience, ouvert depuis 2020).
2. Détailler chaque service avec prix, durée, déroulé, précautions.
3. Rassurer (hygiène, outils à usage unique, thérapeute femme, contre-indications claires).
4. Convertir : bouton de réservation qui envoie les infos du client **par WhatsApp** (pas de backend).

## Où trouver quoi
- Étapes à suivre : `TASKS.md` (on fait **une étape à la fois**, dans l'ordre).
- Faits officiels du centre : `docs/01-infos-centre.md` — seule source de vérité.
- Direction visuelle « عطّار من الأطلس » : `docs/02-direction-design.md`.
- Textes détaillés par page : `docs/03-contenu-detaille.md`.
- Maquettes section par section (spec finale fusionnée des prompts Stitch) : `docs/04-maquettes-pages.md`.
- Arborescence et conventions de code : `docs/05-architecture.md`.
- Informations encore à confirmer : `docs/06-points-a-confirmer.md`.
- Savoir-faire détaillé : `.agents/skills/*/SKILL.md` (lire la skill concernée avant d'écrire le code).

## Règles d'or (détail dans `.agents/rules/`)
1. **Ne jamais inventer** un fait, un avis, un nom, un chiffre, une promesse de guérison.
   Ce qui n'est pas confirmé s'affiche comme placeholder visible `[للتأكيد: ...]`.
2. Tout le texte visible vient de `src/content/*.ts`, jamais écrit en dur dans les composants.
3. Respecter la charte : couleurs du logo, papier + grain, lignes topographiques, pas d'ombres,
   pas de glassmorphism, pas de 3D, pas d'images générées par IA.
4. Arabe, `dir="rtl"`, mobile d'abord, accessibilité AA.
5. Avant d'écrire du code Next.js, lire la doc embarquée de la version installée
   (`node_modules/next/dist/docs/`) — voir le bloc ci-dessous.
6. Après chaque étape : `npm run lint` et `npm run build` sans erreur, puis cocher `TASKS.md`
   et s'arrêter pour validation de l'utilisateur.

## Langue de travail
L'utilisateur (Mohamed) parle français et arabe. Explications et plans en **français** ;
contenu du site en **arabe** ; noms de fichiers/variables en anglais.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
