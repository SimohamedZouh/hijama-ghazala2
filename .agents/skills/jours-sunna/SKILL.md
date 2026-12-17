---
name: jours-sunna
description: Calculer et afficher les 3 prochains jours de hijama sunna (17, 19, 21 du mois hégirien) avec date grégorienne en arabe marocain, sans bibliothèque externe. Utiliser pour l'accueil et la page hijama.
---

# Jours de hijama sunna

## Calcul (`src/lib/hijri.ts`) — API `Intl`, aucun package
```ts
const HIJRI_DAY = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric" });
const HIJRI_MONTH = new Intl.DateTimeFormat("ar-MA-u-ca-islamic-umalqura-nu-latn", { month: "long" });
const GREG = new Intl.DateTimeFormat("ar-MA-u-nu-latn", { weekday: "long", day: "numeric", month: "long" });
```
- Partir d'aujourd'hui à **midi** (évite les décalages de fuseau), avancer jour par jour (max 120),
  garder les jours dont le jour hégirien ∈ {17, 19, 21}, s'arrêter à 3.
- Retour : `{ iso, hijriLabel: "17 جمادى الآخرة", gregorianLabel: "الجمعة، 27 نونبر" }`.
- `ar-MA` donne bien les mois marocains (نونبر، دجنبر…) ; `nu-latn` force les chiffres 0-9.
- Contrôle connu : à partir du 25/11/2026 → 17 جمادى الآخرة = vendredi 27 nov., 19 = dim. 29 nov., 21 = mar. 1er déc.

## Affichage (`SunnahDays`, composant client)
- Avec Cache Components, la date du jour ne doit pas être figée au build : calculer dans le
  navigateur (`useEffect` + état, ou `useSyncExternalStore`), afficher un squelette « … » avant.
- Liste à filets dorés : date hégirienne en Reem Kufi doré, date grégorienne à côté.
- Toujours afficher : « قد يختلف التاريخ بيوم حسب رؤية الهلال في المغرب. »
- Bouton « احجز في يوم مسنون » → `/booking?service=الحجامة` (option : pré-remplir la date).
