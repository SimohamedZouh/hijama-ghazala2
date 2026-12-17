# Kit Antigravity — Site مركز أبو أويس للحجامة والطب البديل

Ce dossier ne contient **pas de code**. Il prépare le terrain pour que l'agent
d'Antigravity construise le site lui-même, étape par étape, sans inventer de contenu.

## Utilisation

1. Ouvrir ce dossier comme workspace dans Antigravity (File → Open Folder).
2. Vérifier que Node.js 20.9 ou plus récent est installé (`node -v`).
3. Dans le panneau agent, taper `/demarrer`. L'agent lit `AGENTS.md`, `TASKS.md` et `docs/`,
   puis exécute l'**étape 0** (création du projet Next.js).
4. Ensuite, taper `/etape-suivante` pour chaque étape. L'agent fait **une seule étape**,
   la vérifie, coche la case dans `TASKS.md` et s'arrête pour votre validation.
5. Taper `/verifier` quand vous voulez un contrôle complet (build, lint, contenu, RTL, mobile).
6. Quand le propriétaire confirme une information, taper `/maj-contenu` et la coller.

Conseil : choisissez le mode **Planning** (pas Fast) dans Antigravity, et relisez le plan
d'implémentation avant d'accepter chaque étape.

## Contenu du dossier

| Chemin | Rôle |
|---|---|
| `AGENTS.md` | Vue d'ensemble que l'agent lit toujours |
| `TASKS.md` | Les 12 étapes, dans l'ordre, avec les critères « terminé » |
| `docs/` | Infos du centre, direction design, contenu détaillé, maquettes par page, architecture, points à confirmer |
| `.agents/rules/` | Règles permanentes : vérité du contenu, design, Next.js 16, RTL/accessibilité |
| `.agents/skills/` | Savoir-faire détaillé par sujet (init, design, réservation WhatsApp, dates sunna, SEO, QA, déploiement) |
| `.agents/workflows/` | Commandes `/demarrer`, `/etape-suivante`, `/verifier`, `/maj-contenu` |
| `assets/photos/` | Déposez ici les **vraies** photos du centre (l'agent les déplacera vers `public/images/`) |

## Stack prévue

Dernière version de Next.js (16.x au 25/11/2026, App Router, Turbopack, Cache Components),
React 19, TypeScript, Tailwind CSS v4, ESLint, Prettier, lucide-react, react-hook-form + zod,
polices Reem Kufi + Tajawal via `next/font/google`, déploiement sur Vercel.
