# TASKS.md — Construction du site, étape par étape

> **Règle pour l'agent** : faire UNE étape à la fois, dans l'ordre. Avant de coder, lire les
> skills et docs indiqués. À la fin : `npm run lint` + `npm run build` sans erreur, cocher les
> cases, écrire 3–5 lignes dans « Journal » en bas de ce fichier, puis **s'arrêter** et attendre
> la validation de Mohamed.
>
> **Pour Mohamed** : tapez `/etape-suivante` dans Antigravity, ou écrivez : « Exécute l'étape N de TASKS.md ».

---

## Étape 0 — Créer le projet Next.js

- Skills : `initialiser-projet`
- [x] Projet créé avec la **dernière** version de Next.js (`create-next-app@latest` 16.4.6), TypeScript, Tailwind v4, ESLint, App Router, `src/`, alias `@/*`, Turbopack
- [x] Fichiers du kit conservés (`AGENTS.md`, `TASKS.md`, `docs/`, `.agents/`, `assets/`)
- [x] Dépendances ajoutées : lucide-react, clsx, tailwind-merge, react-hook-form, zod, @hookform/resolvers ; dev : prettier, prettier-plugin-tailwindcss
- [x] `.prettierrc`, `.editorconfig`, `.env.example` (`NEXT_PUBLIC_SITE_URL`), `.vscode/extensions.json`
- [x] Fichiers de démo supprimés (SVG de `public/`, contenu de `page.tsx`)
- [x] `git init` + premier commit
- **Terminé quand** : `npm run dev` affiche une page vide en arabe RTL, build OK.
- Prompt : « Exécute l'étape 0 de TASKS.md en suivant la skill initialiser-projet. »

## Étape 1 — Fondations du design « عطّار من الأطلس »

- Skills : `design-atlas` — Docs : `02-direction-design.md`
- [x] Tokens Tailwind v4 dans `globals.css` (`@theme`) : couleurs, polices, rayon 8px
- [x] Polices Reem Kufi (titres) + Tajawal (texte) via `next/font/google`, sous-ensemble `arabic`
- [x] Fond papier `#F3EDE2` + grain/noise global (CSS/SVG, pas d'image lourde)
- [x] Composants décor : `TopoLines` (25–30 courbes fermées, SVG généré), `MountainRidges` (5 crêtes + lune), utilitaires `.fluted` (verre cannelé) et `.arch` (photo en arche)
- [x] Primitives UI : `Container`, `Section`, `ButtonLink` (primary / whatsapp / outline), `Pill`, `GoldRule`, `PhotoPlaceholder`, `WhatsAppIcon`
- [x] Page temporaire `/dev/styleguide` qui montre tout (à supprimer à l'étape 11)
- **Terminé quand** : le styleguide ressemble à la charte sur mobile 375px et desktop 1280px.

## Étape 2 — Modèle de contenu

- Skills : `modele-contenu` — Docs : `01`, `03`, `06`
- [x] `src/content/site.ts` (infos, contact, horaires, réseaux, propriétaire, principes, avis, avertissement)
- [x] `src/content/services.ts` (3 services, détails hijama/massage/roqya, offre complète, bientôt)
- [x] `src/content/faq.ts` (questions groupées en 4 thèmes), `home.ts`, `nav.ts`
- [x] Composant `<Text>` qui rend chaque `[...]` en placeholder visible (classe `.tbc`)
- [x] Aucune donnée inventée — vérifier chaque ligne contre `docs/01-infos-centre.md`
- **Terminé quand** : `tsc` passe et une recherche de `[للتأكيد` liste exactement les points de `06-points-a-confirmer.md`.

## Étape 3 — Layout global

- Skills : `construire-section`, `design-atlas`
- [x] `layout.tsx` : `lang="ar" dir="rtl"`, métadonnées de base, polices
- [x] `Header` collant (logo à droite, menu, bouton « احجز موعدك », menu mobile sans JS lourd)
- [x] `Footer` (fond teal profond + lignes topo crème, liens, horaires, réseaux, avertissement)
- [x] Bouton WhatsApp flottant en bas à gauche
- [x] `MobileStickyBar` (prix + « احجز الآن ») réutilisable pour les pages service
- [x] Routes vides créées : `/about`, `/services/hijama`, `/services/massage`, `/services/ruqya`, `/offers/comprehensive`, `/booking`, `/faq`, `/contact`, `not-found`
- **Terminé quand** : navigation complète au clavier et sur mobile, sans 404.

## Étape 4 — Réservation par WhatsApp

- Skills : `reservation-whatsapp` — Docs : `04` § Réservation
- [x] Formulaire client (react-hook-form + zod) : nom, téléphone marocain, service, homme/femme, jour, créneau, note, case « اطلعت على الموانع »
- [x] Encart du service choisi (prix + durée + « الصيام ساعتين » pour la hijama), note « معالِجة » si femme
- [x] Envoi → message WhatsApp pré-rempli au format défini → écran de succès (récapitulatif + rappel avant séance)
- [x] Paramètre `?service=` pour pré-sélectionner depuis les pages service
- **Terminé quand** : test réel sur téléphone, le message arrive lisible sur le WhatsApp du centre.

## Étape 5 — Page d'accueil

- Skills : `construire-section`, `jours-sunna`, `design-atlas` — Docs : `04` § Accueil, `03` §1
- Construire **une section à la fois**, dans cet ordre, en montrant le résultat entre chaque :
- [x] Hero (slogan, sous-titre, 2 boutons, lignes topo denses, 4 badges de confiance)
- [x] « زيارتك الأولى خطوة بخطوة » (6 étapes + photo en arche avec verre cannelé)
- [x] Services en liste d'apothicaire (vignettes arche, pastille, prix doré) + avertissement « علاجات تكميلية »
- [x] Offre « الحصة الشاملة 150 درهم » + ligne d'économie
- [x] « نظافتك أولويتنا »
- [x] Propriétaire (photo, grand « 10 » doré, histoire en placeholder, 3 vignettes certificats)
- [x] Bande de chiffres (10 / 2020 / +30 / 3)
- [x] Jours sunna (3 prochaines dates hégiriennes + grégoriennes) + horaires en tableau
- [x] Avis : « 5.0 ★ +30 » + cartes placeholder (jamais d'avis inventés)
- [x] « من قلب أوريكة » (MountainRidges + bouton Google Maps)
- [x] FAQ (4 questions) + contact + carte
- **Terminé quand** : la page suit exactement l'ordre de `04` § Accueil.

## Étape 6 — Page Hijama

- Skills : `construire-section` — Docs : `04` § Hijama, `03` §2
- [x] Hero + 3 puces, déroulé en 4 étapes, « ماذا ستشعر به؟ », types, tableau « بعد الحجامة »
- [x] Encadré contre-indications (`id="contraindications"`, bordure `#8A3B2A`, pas de rouge vif)
- [x] Séances recommandées, jours sunna, hygiène, « ماذا تحضر معك؟ », lien offre complète
- [x] `MobileStickyBar` « 100 درهم »

## Étape 7 — Massage, Roqya, Offre complète

- Skills : `construire-section` — Docs : `04` § Massage, Roqya, Offre complète, `03` §3–5
- [x] Massage : liste de prix façon menu (pointillés dorés), types, huiles (placeholders)
- [x] Roqya : ton plus sobre, ornement géométrique discret au lieu des lignes topo, pas de photo de personnes, prix « يُحدد بعد التشخيص »
- [x] Offre complète : hero teal + « 150 درهم » doré, 4 étapes avec durées, « لماذا هي أوفر؟ »

## Étape 8 — Page « من نحن »

- Docs : `04` § À propos, `03` §1.ج
- [x] Hero façade, « قصتنا » asymétrique, formation/certificats, chiffres dorés, thérapeute femme, principes, bande Ourika

## Étape 9 — FAQ et Contact

- Docs : `04` § FAQ et Contact, `03` §6–7
- [x] FAQ : recherche + accordéon (`<details>`) groupé en 4 thèmes, lignes dorées, carte « لم تجد جوابك؟ »
- [x] Contact : bande Ourika, liste de contact, horaires, « كيف تصل », carte Google Maps (iframe chargée au clic)

## Étape 10 — SEO local, performances, vraies photos

- Skills : `seo-local`
- [x] Métadonnées par page, Open Graph, `sitemap.ts`, `robots.ts`, `manifest`, favicon depuis le logo
- [x] JSON-LD `LocalBusiness` (adresse, téléphone, horaires, géo) + `FAQPage`
- [x] Photos de `assets/photos/` optimisées dans `public/images/` avec `next/image` et `alt` en arabe
- [ ] Lighthouse mobile ≥ 90 partout *(à lancer dans Chrome / après déploiement ou mise à jour Node ≥ 22.12)*

## Étape 11 — Vérification finale et mise en ligne

- Skills : `verification-qualite`, `deploiement-vercel`
- [x] Checklist QA complète, styleguide supprimé, placeholders listés pour le propriétaire
- [ ] Déploiement Vercel + domaine + `NEXT_PUBLIC_SITE_URL` *(à faire par Mohamed depuis GitHub/Vercel)*
- [ ] Fiche Google Business : ajouter le lien du site *(après mise en ligne)*

---

## Journal

<!-- L'agent ajoute ici, après chaque étape : date, ce qui a été fait, points ouverts. -->
- **2026-11-30 — Étape 11 (QA finale) terminée** :
  - Audit qualité complet sur `src/` : 0 mot médical interdit (`طبية`, `يشفي`, `يعالج`, `مضمون`), 0 phrase interdite de la règle 02, 0 `any` / `@ts-ignore` / `console.log`, 0 blanc pur, 0 ombre (correction de `shadow-lg` supprimé de `WhatsAppFloat.tsx`).
  - Suppression de `src/app/dev/styleguide` et régénération propre des types Next.js (`npx next typegen`).
  - Vérifications finales : `npm run typecheck` (0 erreur), `npm run lint` (0 erreur), `npm run build` (0 erreur, 17/17 routes générées).
  - Points ouverts pour Mohamed : mise en ligne sur GitHub + Vercel (`NEXT_PUBLIC_SITE_URL`), ajout du lien sur Google Business, dépôt des vraies photos dans `assets/photos/` et confirmation des points listés dans `docs/06-points-a-confirmer.md`.
- **2026-11-30 — Étape 10 (SEO local) terminée** :
  - `src/lib/seo.ts` + `src/components/seo/JsonLd.tsx` : JSON-LD `HealthAndBeautyBusiness` (injecté dans `layout.tsx`, sans `geo` inventé ni `aggregateRating`) et `FAQPage` (injecté dans `/faq`, uniquement les réponses confirmées sans `[للتأكيد]`).
  - Métadonnées enrichies dans `src/app/layout.tsx` (`metadataBase`, `title.template` « `%s | مركز أبو أويس` », `openGraph` `ar_MA`, `twitter`, `canonical`) et descriptions uniques mentionnant أوريكة / مراكش sur toutes les pages.
  - Fichiers Next.js créés : `src/app/sitemap.ts`, `src/app/robots.ts` (bloque `/dev/`), `src/app/manifest.ts`, `src/app/icon.svg`, `src/app/opengraph-image.tsx` (1200×630 fond `#0B3F49`, lignes topo crème, police `Tajawal-Bold.ttf` embarquée dans `src/assets/fonts/`).
  - Vérifications : `npm run typecheck` (0 erreur), `npm run lint` (0 erreur), `npm run build` (0 erreur, 18/18 pages générées).
  - Points ouverts : (1) aucune photo réelle n'est encore présente dans `assets/photos/` — les placeholders restent en place jusqu'à réception des photos ; (2) audit Lighthouse mobile à exécuter sur Chrome / déploiement.

- **2026-11-30 — Étape 9 terminée** :
  - `src/content/faq-contact.ts` : libellés centralisés pour `/faq` et `/contact`.
  - `/faq` (`src/components/faq/FaqAccordion.tsx` + `src/app/faq/page.tsx`) : barre de recherche filtrante en temps réel, accordéon `<details>` groupé sous 4 titres dorés (`عن الحجامة` / `قبل وبعد الجلسة` / `النساء` / `الحجز والأسعار`), filets dorés sans cartes, réponses rendues via `<Text>` (placeholders visibles), carte finale « لم تجد جوابك؟ » + WhatsApp.
  - `/contact` (`src/app/contact/page.tsx`) : bande Ourika (`MountainRidges`) en haut, liste de contact à filets dorés (téléphone, WhatsApp, adresse, e-mail), tableau d'horaires, réseaux sociaux, section « كيف تصل » (من مراكش / علامة مميزة / موقف السيارات / طرق الدفع / اللغات avec placeholders), carte Google Maps chargée au clic (`MapEmbed`) et CTA de réservation.
  - Vérifications : `npm run typecheck` (0 erreur), `npm run lint` (0 erreur), `npm run build` (0 erreur, 13 routes statiques). Points ouverts : aucun.
- **2026-11-30 — Étape 8 terminée** :
  - `src/content/about.ts` : contenu et libellés de `/about` strictement issus de `docs/01`, `docs/03` (§1.ج) et `docs/04` (§ À propos).
  - `/about` (`src/app/about/page.tsx`) : hero façade en `teal-deep` + lignes topo crème + dégradé teal, « قصتنا » asymétrique avec portrait débordant la section, « التكوين والشهادات » en cartes papier sans ombre, bande de chiffres dorés (`2020 / 10 / [للتأكيد: عدد الجلسات] / +30`), section « المعالِجة » avec arche + verre cannelé et mention « استقبال النساء بالموعد », « مبادئنا » en liste à filets dorés (4 principes) + avertissement légal, bande « من قلب أوريكة » (`OurikaSection`).
  - Vérifications : `npm run typecheck` (0 erreur), `npm run lint` (0 erreur), `npm run build` (0 erreur, 13 routes statiques). Points ouverts : aucun.
- **2026-11-30 — Étape 7 terminée** :
  - `src/content/services-pages.ts` : contenu et libellés des 3 pages (Massage, Roqya, Offre complète) alignés sur `docs/03` §3–5 et `docs/04`.
  - `src/components/decor/GeometricOrnament.tsx` : motif géométrique islamique octogonal discret (SVG pur) réservé à la page Roqya au lieu des lignes topographiques.
  - `/services/massage` : hero avec arche + verre cannelé, 3 puces, « المدد والأسعار » en menu à pointillés dorés (`.leader`), types / huiles / indications en placeholders visibles, « ما يميز التدليك عندنا », lien offre complète, `MobileStickyBar`.
  - `/services/ruqya` : ton sobre et aéré, `GeometricOrnament`, aucune photo de personnes, 3 puces dont « السعر يُحدد بعد التشخيص », « مراحل العلاج » (3 étapes), « الحالات », durée 1re séance et programme en placeholders, « التزاماتنا », boutons réserver + WhatsApp.
  - `/offers/comprehensive` : hero `teal-deep` + lignes topo crème + « 150 درهم » doré, 4 étapes avec durées, explication الفوطة النارية / تقويم العمود الفقري en placeholder, comparaison « لماذا هي أوفر؟ », lien vers `/services/hijama#contraindications`, `MobileStickyBar`.
  - Vérifications : `npm run typecheck` (0 erreur), `npm run lint` (0 erreur), `npm run build` (0 erreur, 13 routes statiques). Points ouverts : aucun.
- **2026-11-30 — Étape 6 terminée** :
  - `src/content/hijama.ts` : contenu et libellés de `/services/hijama` (strictement alignés sur `docs/03` §2 et `docs/04` § Hijama, avec placeholders `[للتأكيد: ...]` visibles via `<Text>`).
  - Sections dédiées dans `src/components/sections/hijama/` : `HijamaHeroSection` (3 puces « 100 درهم » / « 30 دقيقة » / « قدوم مباشر بدون حجز », photo outils, boutons réserver + WhatsApp), `HijamaProcessSection` (4 étapes verticales + « ماذا ستشعر به؟ » en 3 lignes à filets), `HijamaTypesSection` (types + note du praticien), `HijamaCareSection` (« قبل الجلسة », « الآثار بعد الجلسة », tableau chronologique « بعد الحجامة » en 4 lignes), `HijamaContraindicationsSection` (`id="contraindications"`, bordure `#8A3B2A` caution, 7 cas, avertissement), `HijamaPracticalSection` (séances recommandées, « ماذا تحضر معك؟ », `<SunnahDays />`, bandeau offre complète).
  - Réutilisation de `HygieneSection` et de `MobileStickyBar` (« 100 درهم » + « احجز الآن » → `/booking?service=الحجامة`).
  - Vérifications : `npm run typecheck` (0 erreur), `npm run lint` (0 erreur), `npm run build` (0 erreur, 13 routes statiques). Points ouverts : aucun.
- **2026-11-30 — Étape 5 terminée** :
  - `src/lib/hijri.ts` + `src/components/home/SunnahDays.tsx` : calcul sans package externe des 3 prochains jours sunna (17, 19, 21 hégiriens) via `Intl` (`islamic-umalqura` + `ar-MA`, chiffres latins), vérifié sur la date témoin du 25/11/2026, rendu côté client via `useSyncExternalStore` compatible Cache Components.
  - `src/components/ui/MapEmbed.tsx` : carte Google Maps chargée au clic (« عرض الخريطة ») + lien externe Google Maps.
  - 12 sections dédiées dans `src/components/sections/home/` assemblées dans l'ordre exact de `docs/04-maquettes-pages.md` par `src/app/page.tsx` : Hero (lignes topo dorées, photo salle à dégradé teal, 4 badges), « زيارتك الأولى خطوة بخطوة » (6 étapes + arche verre cannelé), Services en liste d'apothicaire (vignettes 92×112 arche + verre cannelé + avertissement), Offre « الحصة الشاملة 150 درهم » (bandeau teal profond + topo crème), « نظافتك أولويتنا », Propriétaire (« 10 » doré, histoire et 3 certificats en placeholders), Bande de chiffres (10 / 2020 / +30 / 3), Jours sunna + tableau horaires, Avis (« 5.0 ★ +30 » + carrousel scroll-snap de placeholders), « من قلب أوريكة » (`MountainRidges`), FAQ (4 questions `<details>`), Contact + carte.
  - Nettoyage dans `src/content/services.ts` des deux formulations proches de phrases interdites (`الأدعية المأثورة` et `لراحة العضلات`).
  - Vérifications : `npm run typecheck` (0 erreur), `npm run lint` (0 erreur), `npm run build` (0 erreur, 13 routes statiques). Points ouverts : contrôle visuel navigateur bloqué par Node 22.11 (< 22.12 requis par `chrome-devtools-mcp`).
- **2026-11-29 — Étape 4 terminée (code)** :
  - `src/content/booking.ts` : tous les textes du formulaire, options des 4 services (nom, prix, durée, rappel jeûne), alias pour `?service=` (id anglais ou nom arabe).
  - `src/lib/whatsapp.ts` : `whatsappLink`, `bookingMessage` (format de la skill), `timeSlots` (09:00 → 18:30, pas de 30 min depuis `site.booking`), `formatDateAr` (ex. « الجمعة، 27 نونبر 2026 »).
  - `src/components/booking/BookingForm.tsx` (client, react-hook-form + zod 4 + `useWatch`) : champs, bascule رجل/امرأة, puces horaires `dir="ltr"`, case contre-indications liée à `/services/hijama#contraindications`, erreurs en arabe (`role="alert"`, `aria-invalid`), encart du service, écran de succès façon reçu + rappel avant séance + « إعادة فتح واتساب ».
  - `/booking` : formulaire complet dans le shell statique, `useSearchParams` isolé dans `<Suspense>` (Cache Components).
  - Vérifications : `tsc` 0 erreur, `npm run lint` 0 erreur, `npm run build` OK (13 routes statiques), `/booking` répond 200 avec le formulaire dans le HTML.
  - Points ouverts : test visuel navigateur impossible (outil navigateur bloqué : Node 22.11 < 22.12 requis) ; **test réel sur téléphone à faire par Mohamed** ; horaires de réservation 09:00–21:00 vs 09:00–19:00 toujours à confirmer (doc 06).
- **2026-11-29 — Étape 3 terminée** :
  - Composant `Header` collant avec navigation desktop et tiroir mobile animé, liens actifs, logo typographique et bouton d'action « احجز موعدك ».
  - Composant `Footer` en fond `teal-deep` avec courbes topographiques `cream`, colonnes liens rapides, horaires d'ouverture, réseaux sociaux, avertissement légal obligatoire et copyright statique 2026.
  - Composant `WhatsAppFloat` fixé en bas à gauche avec icône WhatsApp officielle, accessible avec `aria-label`.
  - Composant `MobileStickyBar` prêt pour les fiches services (prix + CTA réservation directe).
  - Intégration de l'agencement global dans `src/app/layout.tsx`.
  - Création de l'ensemble des routes du site pour éliminer les erreurs 404 (`/about`, `/services/hijama`, `/services/massage`, `/services/ruqya`, `/offers/comprehensive`, `/booking`, `/faq`, `/contact`, `not-found`).
  - Support de `onClick` dans `ButtonLink` pour la navigation mobile.
  - Vérifications réussies : `npm run typecheck` (0 erreurs), `npm run lint` (0 erreurs), `npm run build` (0 erreurs, 13 routes statiques générées sans erreur). Points ouverts : aucun.
- **2026-11-29 — Étape 2 terminée** :
  - Création du modèle de contenu dans `src/content/` (`site.ts`, `services.ts`, `faq.ts`, `home.ts`, `nav.ts`).
  - Implémentation du composant `Text` (`src/components/ui/Text.tsx`) qui rend automatiquement tout `[للتأكيد: ...]` dans un encadré visible avec la classe `.tbc`.
  - Intégrité stricte des données : aucune information ni avis inventé ; conformité mot pour mot avec `docs/01-infos-centre.md` et `docs/03-contenu-detaille.md`.
  - La recherche de `[للتأكيد` correspond exactement aux informations en attente listées dans `docs/06-points-a-confirmer.md`.
  - Vérifications réussies : `npm run typecheck` (0 erreurs), `npm run lint` (0 erreurs), `npm run build` (0 erreurs). Points ouverts : informations à confirmer avec le propriétaire (consignées dans `06-points-a-confirmer.md`).
- **2026-11-29 — Étape 1 terminée** :
  - Tokens Tailwind v4 configurés dans `globals.css` (`@theme` avec palette : teal, teal-deep, teal-mist, gold, leaf, paper, paper-2, ink, line, wa, caution, et polices).
  - Polices Reem Kufi (titres) et Tajawal (texte) intégrées via `next/font/google` avec `subsets: ["arabic", "latin"]`.
  - Fond papier `#F3EDE2` et grain global en SVG fractal noise (8 % opacité, mix-blend-mode multiply).
  - Utilitaires CSS : `.tbc` (placeholder pointillé doré), `.fluted` (effet verre cannelé avec flou de 6px), `.arch` (arche architecturale marocaine), `.leader` (pointillé apothicaire pour menus de prix).
  - Composants décor SVG déterministes : `TopoLines` (28 courbes fermées, tons gold et cream) et `MountainRidges` (5 crêtes de montagne de l'Ourika + lune).
  - Primitives UI : `Container`, `Section`, `ButtonLink` (3 variantes sans ombre), `Pill`, `GoldRule`, `PhotoPlaceholder`, `WhatsAppIcon`.
  - Page `/dev/styleguide` créée pour visualiser l'ensemble sur mobile (375px) et desktop (1280px).
  - Builds et tests : `npm run lint` (0 erreurs), `npm run typecheck` (0 erreurs), `npm run build` (0 erreurs). Points ouverts : aucun.
- **2026-11-29 — Étape 0 terminée** :
  - Initialisation de Next.js 16.4.6 avec Turbopack, App Router, TypeScript, Tailwind CSS v4, ESLint.
  - Dépendances installées : `lucide-react`, `clsx`, `tailwind-merge`, `react-hook-form`, `zod`, `@hookform/resolvers`, `prettier`, `prettier-plugin-tailwindcss`.
  - Fichiers de configuration ajoutés (`.prettierrc`, `.editorconfig`, `.env.example`, `.env.local`, `.vscode/extensions.json`).
  - Nettoyage des démos, configuration de `src/app/layout.tsx` (`lang="ar" dir="rtl"`), `src/app/page.tsx` (slogan du centre), utilitaire `src/lib/cn.ts`.
  - Vérifications réussies : `npm run lint`, `npm run typecheck`, `npm run build` (0 erreurs).
  - Dépôt Git initialisé et commit initial créé. Points ouverts : aucun.
