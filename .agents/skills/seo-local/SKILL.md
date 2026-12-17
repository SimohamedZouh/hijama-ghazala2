---
name: seo-local
description: SEO local pour un centre à Ourika (métadonnées, Open Graph, sitemap, robots, manifest, JSON-LD LocalBusiness et FAQPage, images optimisées, performances). Utiliser pour l'étape 10.
---

# SEO local et performances

## Métadonnées
- `layout.tsx` : `metadataBase` = `process.env.NEXT_PUBLIC_SITE_URL`, `title.template`
  `"%s | مركز أبو أويس"`, description avec « أوريكة » et « بوميا », `openGraph.locale: "ar_MA"`.
- Chaque page : `title` + `description` uniques en arabe (service + أوريكة / مراكش).
- `opengraph-image.tsx` (ImageResponse) : fond teal profond, lignes topo crème, nom du centre en
  Reem Kufi (charger la police en ArrayBuffer), 1200×630.
- `sitemap.ts`, `robots.ts`, `manifest.ts` (name, short_name, theme_color #0B5563, background #F3EDE2, icônes depuis le logo).

## JSON-LD (`src/components/seo/JsonLd.tsx`, `<script type="application/ld+json">`)
- Type `HealthAndBeautyBusiness` (sous-type de LocalBusiness) : name, url, telephone `+212677306373`,
  email, address (streetAddress « مفترق الطرق بوميا، جنب كاش بلوس », addressLocality « أوريكة »,
  addressRegion « مراكش-آسفي », addressCountry « MA »), `hasMap` = lien Google Maps,
  `openingHoursSpecification` 7 jours 09:00–19:00, `sameAs` = réseaux, `foundingDate` 2020-03-01,
  `priceRange` « 100–150 MAD ».
- `geo` uniquement si Mohamed fournit les coordonnées exactes (ne pas deviner).
- **Pas** d'`aggregateRating` (interdit pour des avis non hébergés sur le site).
- Page FAQ : `FAQPage` avec uniquement les réponses confirmées (exclure les `[للتأكيد]`).

## Images
- Originaux dans `assets/photos/<catégorie>/` → exporter en WebP ≤ 300 Ko, ~1600px de large,
  dans `public/images/<catégorie>/`, noms en anglais (`facade-1.webp`).
- `next/image` avec `sizes`, `priority` seulement sur l'image du hero, `alt` arabe précis.

## Contrôle
Lighthouse mobile ≥ 90 (Performance, Accessibilité, Bonnes pratiques, SEO) sur chaque page ;
valider le JSON-LD avec le Rich Results Test de Google.
