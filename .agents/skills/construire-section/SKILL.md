---
name: construire-section
description: Méthode pour construire une section ou une page du site (Accueil, Hijama, Massage, Roqya, Offre, À propos, FAQ, Contact) à partir de docs/04-maquettes-pages.md. Utiliser aux étapes 3 et 5 à 9.
---

# Construire une section

## Avant
1. Lire la section concernée dans `docs/04-maquettes-pages.md` et le texte dans `docs/03-contenu-detaille.md`.
2. Vérifier que tout le texte nécessaire existe dans `src/content/` ; sinon l'y ajouter
   (mot pour mot depuis les docs, ou en `[للتأكيد: …]`).
3. Choisir le type de mise en page — alterner sur une même page :
   (a) split asymétrique image + texte, image qui déborde de la section ;
   (b) bande pleine largeur (photo ou MountainRidges) avec texte ;
   (c) liste textuelle à filets dorés (au lieu de cartes).

## Pendant
- Un fichier par section : `src/components/sections/<page>/<Nom>Section.tsx`, Server Component.
- La page (`page.tsx`) ne fait qu'assembler les sections dans l'ordre de la spec.
- Fond décoratif : `<TopoLines />` en absolu derrière le contenu (`relative overflow-hidden` sur la section).
- Photos : `PhotoPlaceholder` tant que la vraie photo n'est pas dans `public/images/`.
- Textes via `<Text>` ; prix en `text-gold font-display` ; icônes lucide `strokeWidth={1.5}`.
- Boutons de réservation : `/booking?service=<nom arabe encodé>` ; WhatsApp : `whatsappLink(...)`.

## Après (à chaque section)
- Capture mobile 375px + desktop 1280px dans le navigateur Antigravity, la montrer à Mohamed.
- Vérifier : RTL correct, aucune ombre, aucun texte inventé, contraste lisible, un seul `h1` par page.
- `npm run lint`.

## Patrons utiles
- **Parcours numéroté** : `<ol>` avec numéro doré en Reem Kufi et fil vertical `border-s border-gold/40`.
- **Menu d'apothicaire** : ligne `flex items-baseline` : nom · `.leader` · prix doré.
- **Accordéon** : `<details>` + `<summary>` (pas de JS), séparés par `border-b border-gold/40`.
- **Carrousel d'avis** : `flex overflow-x-auto snap-x snap-mandatory`, cartes `snap-start`.
- **Contre-indications** : `border border-caution bg-paper`, icône `AlertTriangle` caution, pas de rouge vif.
- **Carte Google Maps** : bouton « عرض الخريطة » qui remplace une image statique par l'`iframe`
  (petit composant client) pour ne pas alourdir le chargement.
