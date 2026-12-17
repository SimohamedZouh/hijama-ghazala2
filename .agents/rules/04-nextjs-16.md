---
trigger: glob
globs: "src/**/*.ts, src/**/*.tsx, next.config.ts"
description: Bonnes pratiques Next.js 16 (App Router, Cache Components, Tailwind v4)
---

# Next.js 16 — à respecter

- Avant d'utiliser une API Next.js, lire le guide correspondant dans
  `node_modules/next/dist/docs/01-app/` (la version installée fait foi, pas tes souvenirs).
- App Router, Server Components par défaut ; `"use client"` seulement pour l'interactivité.
- `cacheComponents` est actif : pas de `new Date()`, `Math.random()`, `cookies()`, `headers()`
  dans un Server Component sans `<Suspense>` ou `"use cache"`. Dates du jour → côté client.
- Types de props de page/layout : helpers globaux `PageProps<"/route">` / `LayoutProps<"/route">`.
  `params` et `searchParams` sont des Promises.
- Métadonnées via `export const metadata` / `generateMetadata` ; fichiers `sitemap.ts`, `robots.ts`, `manifest.ts`.
- Tailwind v4 : configuration dans `globals.css` (`@theme`), pas de `tailwind.config.js`.
- `next/font/google` pour Reem Kufi et Tajawal (sous-ensembles `arabic`, `latin`).
- `next/image` pour toute image ; `next/link` pour la navigation interne.
- Typage strict : pas de `any`, pas de `@ts-ignore`.
