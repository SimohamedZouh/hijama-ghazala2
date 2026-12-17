---
name: verification-qualite
description: Checklist de vérification complète (build, lint, types, contenu non inventé, design, RTL, mobile, accessibilité, liens). Utiliser à la fin de chaque étape et pour /verifier.
---

# Vérification qualité

## Technique
- [ ] `npm run typecheck`, `npm run lint`, `npm run build` : 0 erreur, 0 avertissement non justifié
- [ ] Aucune erreur dans la console du navigateur, aucune 404 (parcourir toutes les routes)
- [ ] Pas de `any`, `@ts-ignore`, `console.log`, code mort, fichiers de démo

## Contenu
- [ ] `grep -rn "طبية\|يشفي\|يعالج\|مضمون" src` → rien
- [ ] Phrases interdites de la règle 02 absentes
- [ ] Aucun avis, nom, chiffre ou certificat inventé ; `reviews.items` ne contient que de vrais avis
- [ ] Chaque `[للتأكيد` est visible (classe `.tbc`) et listé dans `docs/06-points-a-confirmer.md`
- [ ] Prix, horaires, téléphone, adresse identiques à `docs/01-infos-centre.md`
- [ ] Avertissement « علاجات تكميلية » présent ; contre-indications complètes sur la page hijama

## Design
- [ ] Aucune ombre, aucun blanc pur, aucun glassmorphism ; couleurs = tokens uniquement
- [ ] Lignes topo, grain, verre cannelé, arches présents là où la spec les demande
- [ ] Alternance des mises en page (pas une suite de grilles de cartes)

## RTL, mobile, accessibilité
- [ ] Rendu correct à 360, 375, 768, 1280px ; rien ne déborde horizontalement
- [ ] Téléphones et heures dans le bon ordre (`dir="ltr"`)
- [ ] Navigation clavier complète, focus visible, cibles ≥ 44px, un `h1` par page
- [ ] Contraste AA (outil Lighthouse / axe)

## Fonctionnel
- [ ] Réservation : validation, message WhatsApp correct, écran de succès, pré-sélection `?service=`
- [ ] Liens `tel:`, `mailto:`, WhatsApp, Google Maps, réseaux sociaux fonctionnent
- [ ] Jours sunna : 3 dates cohérentes avec un calendrier hégirien

Rendre le résultat sous forme de tableau ✅/❌ avec, pour chaque ❌, le fichier et la correction proposée.
