---
name: modele-contenu
description: Construire src/content/*.ts à partir des docs du centre, avec placeholders [للتأكيد] et le composant <Text>. Utiliser pour l'étape 2 et pour toute mise à jour de contenu.
---

# Modèle de contenu

## Fichiers
- `site.ts` : name, shortName, tagline, intro, distinction, openedYear 2020 ; `location` (address,
  landmark, mapsUrl, fromMarrakech, parking) ; `contact` (phoneDisplay `0677306373`,
  phoneIntl `+212677306373`, whatsapp `212677306373`, email) ; `social` (facebook, instagram,
  tiktok **sans** le « ش » final) ; `hours` (tous les jours 09:00–19:00, hommes à tout moment,
  femmes sur RDV avec معالِجة) ; `booking` (slotStart 09:00, slotEnd 19:00, slotMinutes 30,
  maxSimultaneous 3, whatsappGreeting « السلام عليكم، أريد حجز لخدمة », reassurance) ;
  `owner` ; `femaleTherapist` ; `principles` (4) ; `reviews` (`googleCount "+30"`, rating 5,
  `items: []` vide) ; `disclaimer`.
- `services.ts` : type `Service` (slug, href, name, summary, price, priceValue|null, duration,
  bookingMode) ; tableau des 3 services ; objets `hijama` (contraindications ×7, before, afterTimeline ×4,
  sessions, feelings, types, marks, bring, sunnahDays [17,19,21]), `massage`, `ruqya`,
  `comprehensiveOffer` (150, 4 étapes, savingLine), `comingSoon`, `bookingServices` (`as const`, 4 options).
- `faq.ts` : `{ q, a, group, home? }` ; 4 groupes ; `home: true` pour les 4 questions de l'accueil.
- `home.ts` : `firstVisit` (6 étapes), `hygiene`, `stats` (10 / 2020 / +30 / 3), `whyPeopleCome`.
- `nav.ts` : liens du menu.

Tout en `as const` pour un typage strict. Valeurs reprises **mot pour mot** des docs.

## Placeholders
Toute info manquante = chaîne contenant `[للتأكيد: …]` (ex. `"[للتأكيد] درهم"`).
Composant `src/components/ui/Text.tsx` :
```tsx
export function Text({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\])/g).map((p, i) =>
    p.startsWith("[") ? <span key={i} className="tbc" title="معلومة تنتظر تأكيد صاحب المركز">{p}</span> : p);
}
```
Rendre **tout** texte de contenu via `<Text>`.

## Contrôle
`grep -rn "للتأكيد" src/content` doit correspondre à la liste de `docs/06-points-a-confirmer.md`.
Relire chaque valeur contre `docs/01-infos-centre.md`.
