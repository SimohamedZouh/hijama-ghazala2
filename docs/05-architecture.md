# Architecture cible et conventions

## Arborescence (à créer par l'agent au fil des étapes)
```
.
├── AGENTS.md · TASKS.md · README.md
├── docs/                      # ce dossier (ne pas modifier sans demande)
├── .agents/                   # rules, skills, workflows Antigravity
├── assets/photos/             # photos brutes fournies par Mohamed (non servies)
├── public/images/             # photos optimisées (webp/avif), logo, og-image
└── src/
    ├── app/
    │   ├── layout.tsx         # lang="ar" dir="rtl", polices, Header/Footer/WhatsApp
    │   ├── globals.css        # @theme Tailwind v4 + grain + utilitaires (.tbc .fluted .arch .leader)
    │   ├── page.tsx           # Accueil (assemble des sections)
    │   ├── about/page.tsx
    │   ├── services/{hijama,massage,ruqya}/page.tsx
    │   ├── offers/comprehensive/page.tsx
    │   ├── booking/page.tsx
    │   ├── faq/page.tsx · contact/page.tsx · not-found.tsx
    │   ├── sitemap.ts · robots.ts · manifest.ts · opengraph-image.tsx
    ├── components/
    │   ├── layout/            # Header, Footer, WhatsAppFloat, MobileStickyBar
    │   ├── decor/             # TopoLines, MountainRidges, GeoOrnament (roqya)
    │   ├── ui/                # Container, Section, ButtonLink, Pill, GoldRule, PhotoPlaceholder, Text, WhatsAppIcon
    │   ├── sections/home/     # HeroSection, FirstVisitSection, ServicesMenu, OfferBand, ...
    │   ├── sections/services/ # ContraindicationsBox, AfterTimeline, PriceMenu, ...
    │   ├── booking/           # BookingForm (client), BookingSuccess
    │   └── seo/               # JsonLd
    ├── content/               # site.ts, services.ts, faq.ts, home.ts, nav.ts — TOUT le texte
    └── lib/                   # cn.ts, whatsapp.ts, hijri.ts
```

## Conventions
- **Server Components par défaut.** `"use client"` uniquement pour : formulaire de réservation,
  jours sunna (date du jour), recherche FAQ, carrousel si nécessaire. Garder ces îlots petits.
- **Cache Components** est activé par défaut dans Next.js 16 : n'appeler ni `new Date()` ni
  `Math.random()` dans un Server Component non mis en cache (sinon erreur de prérendu). Les dates
  du jour se calculent côté client. Lire `node_modules/next/dist/docs/01-app/02-guides/` avant
  toute question de cache.
- Pages entièrement statiques (aucune base de données, aucune API, aucun backend).
- Composants : PascalCase, un composant par fichier, props typées, pas de `any`.
- Styles : classes Tailwind + tokens du `@theme` ; jamais de couleur hexadécimale en dur dans un composant.
- Icônes : `lucide-react`, `strokeWidth={1.5}`, couleur teal, avec parcimonie.
- Images : `next/image`, `sizes` renseigné, `alt` en arabe descriptif.
- Liens externes : `target="_blank" rel="noopener noreferrer"`.
- Numéros et heures dans du texte arabe : envelopper dans `dir="ltr"` quand l'ordre se casse.
- Commits : un commit par étape de TASKS.md, message `étape N : ...`.
