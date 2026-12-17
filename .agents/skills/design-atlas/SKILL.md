---
name: design-atlas
description: Mettre en œuvre la charte « عطّار من الأطلس » (tokens Tailwind v4, polices arabes, papier + grain, lignes topographiques, crêtes d'Ourika, verre cannelé, arches). Utiliser pour l'étape 1 et pour tout composant visuel.
---

# Design « عطّار من الأطلس »

Référence complète : `docs/02-direction-design.md`. Tout est fait en CSS/SVG, aucun fichier image décoratif.

## Tokens (`src/app/globals.css`)
```css
@import "tailwindcss";
@theme {
  --color-teal: #0b5563;  --color-teal-deep: #0b3f49; --color-teal-mist: #9dbec1;
  --color-gold: #b08d3c;  --color-leaf: #7cb518;      --color-paper: #f3ede2;
  --color-paper-2: #ebe3d4; --color-ink: #1b2a2f;     --color-line: #d9cfbf;
  --color-wa: #25d366;    --color-caution: #8a3b2a;
  --font-display: var(--font-reem-kufi), serif;
  --font-sans: var(--font-tajawal), system-ui, sans-serif;
  --radius-card: 8px;
}
```
Base : `html` fond paper + texte ink ; `body` 17px, line-height ~1.85 ; `h1–h3` en `font-display` teal.

## Polices (`layout.tsx`)
`Reem_Kufi` (weights 400–700) et `Tajawal` (400, 500, 700) depuis `next/font/google`,
`subsets: ["arabic","latin"]`, `variable: "--font-reem-kufi"` / `"--font-tajawal"`, `display: "swap"`.

## Grain global
`body::before` fixe, `pointer-events:none`, opacité ~0.08, `mix-blend-mode:multiply`, fond =
SVG inline en data-URI avec `<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3">`.

## `TopoLines` (Server Component, SVG)
- `viewBox 0 0 1280 640`, `preserveAspectRatio="xMidYMid slice"`, position absolue, `aria-hidden`.
- 3 « sommets » ; pour chacun 9–11 courbes **fermées** : rayon `14 + niveau × pas` ; 64 points
  sur un cercle déformé par `1 + .16 sin(3t+seed+l·.35) + .08 sin(5t+2.1·seed) + .05 cos(7t+.6l)`,
  étiré en x (×1.25) et écrasé en y (×0.8). Calcul **déterministe** (pas de `Math.random`).
- Total visé : 25–30 lignes, trait 1px `vector-effect: non-scaling-stroke`.
- Props : `tone: "gold" | "cream"` (opacité 0.25 / 0.15), `className`.

## `MountainRidges`
SVG 1440×520 : ciel `#C9DCDC`, lune `#F3EDE2` (r≈46, opacité .85), 5 polygones de crêtes
`#9DBEC1 → #6E9EA4 → #3F7B85 → #1C5E69 → #0B3F49`, sommets calculés par `|sin|`.

## Utilitaires CSS (`@layer components`)
- `.tbc` : placeholder visible — bordure 1px pointillée gold, texte `#7a6328`, fond gold 8 %.
- `.fluted` : `repeating-linear-gradient(90deg, …)` fines bandes claires/sombres (~14px) + `backdrop-filter: blur(6px)`, posé sur la moitié d'une photo.
- `.arch` : `border-radius: 999px 999px 8px 8px; overflow:hidden`.
- `.leader` : `flex:1; border-bottom:1px dotted gold` pour les menus de prix.

## Primitives (`src/components/ui/`)
`Container` (max-w-6xl, px-5 md:px-8), `Section` (py-14 md:py-20, relative), `ButtonLink`
(variants primary teal / whatsapp / outline ; rayon 8px ; pas d'ombre), `Pill`, `GoldRule`,
`PhotoPlaceholder` (fond paper-2 + `.tbc` « [صورة حقيقية: …] »), `WhatsAppIcon` (SVG officiel du glyphe).

## Contrôle visuel
Créer `/dev/styleguide` montrant couleurs, titres, boutons, TopoLines (2 tons), crêtes, arche + verre
cannelé, placeholder. Vérifier qu'on ne voit **aucune** ombre ni blanc pur.
