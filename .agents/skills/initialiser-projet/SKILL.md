---
name: initialiser-projet
description: Créer le projet Next.js (dernière version) dans ce workspace sans écraser les fichiers du kit, installer et configurer les outils. Utiliser pour l'étape 0 de TASKS.md.
---

# Initialiser le projet

## Pré-requis
- `node -v` ≥ 20.9 (sinon demander à Mohamed d'installer Node LTS). `npm -v`, `git --version`.

## 1. Créer l'app dans un sous-dossier temporaire
`create-next-app` refuse un dossier contenant `AGENTS.md`, `README.md`, `TASKS.md`, `.agents/`.
On crée donc dans `abou-ouaiss-hijama/` (nom valide pour npm — pas de `_` au début) puis on remonte
les fichiers. Commandes testées avec Next.js 16.4 :

```bash
npx create-next-app@latest abou-ouaiss-hijama --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --turbopack --no-agents-md --disable-git --yes
```

Vérifier dans `abou-ouaiss-hijama/package.json` que `next` est bien la dernière version (`npm view next version`).

## 2. Remonter les fichiers (fonctionne sous Windows, macOS, Linux)
```bash
node -e "const fs=require('fs'),p=require('path'),d='abou-ouaiss-hijama';for(const f of fs.readdirSync(d)){if(['README.md','AGENTS.md','CLAUDE.md','.git'].includes(f))continue;fs.renameSync(p.join(d,f),f)}fs.rmSync(d,{recursive:true,force:true})"
```
- On garde **notre** `README.md` et **notre** `AGENTS.md` (qui contient déjà le bloc Next.js).
- Si `next dev` réécrit le bloc `nextjs-agent-rules` dans `AGENTS.md`, c'est normal : il ne touche qu'à ce bloc.

## 3. Dépendances
```bash
npm i lucide-react clsx tailwind-merge react-hook-form zod @hookform/resolvers
npm i -D prettier prettier-plugin-tailwindcss
```

## 4. Fichiers de config
- `.prettierrc` : `{ "printWidth": 110, "plugins": ["prettier-plugin-tailwindcss"] }`
- `package.json` scripts : ajouter `"format": "prettier --write ."` et `"typecheck": "tsc --noEmit"`.
- `.editorconfig` : utf-8, lf, indent 2 espaces.
- `.env.example` : `NEXT_PUBLIC_SITE_URL=https://exemple.ma` ; copier en `.env.local` avec `http://localhost:3000`.
- `.vscode/extensions.json` : `bradlc.vscode-tailwindcss`, `dbaeumer.vscode-eslint`, `esbenp.prettier-vscode`.
- `.gitignore` : vérifier `.env*.local`, ajouter `assets/photos/**/*.jpg` si les originaux sont lourds (demander).
- **Ne pas** modifier `next.config.ts` au-delà de ce que génère create-next-app (Cache Components y est déjà).

## 5. Nettoyage
- Supprimer les SVG de démo de `public/`.
- `src/app/page.tsx` → simple `<main>` avec le slogan du centre.
- `src/app/layout.tsx` → `lang="ar" dir="rtl"` (les polices viennent à l'étape 1).
- `src/lib/cn.ts` : `export const cn = (...i: ClassValue[]) => twMerge(clsx(i))`.

## 6. Vérifier et committer
```bash
npm run lint && npm run build
git init && git add -A && git commit -m "étape 0 : initialisation Next.js"
```
Note : la récupération des polices Google pendant le build nécessite Internet.
