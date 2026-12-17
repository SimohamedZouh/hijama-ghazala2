---
trigger: glob
globs: "*.tsx"
description: Arabe RTL, mobile d'abord et accessibilité
---

# RTL, mobile, accessibilité

- `<html lang="ar" dir="rtl">`. Utiliser les classes logiques (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`)
  plutôt que `ml-`/`mr-`/`left-`/`right-`, sauf placement voulu (bouton WhatsApp en bas à gauche).
- Numéros de téléphone, heures et URLs : `dir="ltr"` si l'affichage se mélange.
- Mobile d'abord : concevoir à 375px, puis `md:` et `lg:`. Cibles tactiles ≥ 44px.
- Contraste AA minimum (le doré sur papier ne sert pas pour du texte courant de petite taille).
- Un seul `<h1>` par page, hiérarchie de titres respectée, `alt` en arabe, `aria-label` sur les boutons-icônes.
- Accordéons avec `<details>/<summary>` ; formulaires avec `<label>` et messages d'erreur liés.
- Respecter `prefers-reduced-motion` pour toute animation.
