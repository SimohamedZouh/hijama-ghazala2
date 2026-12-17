---
name: deploiement-vercel
description: Mettre le site en ligne sur Vercel avec GitHub, variables d'environnement et nom de domaine. Utiliser pour l'étape 11.
---

# Déploiement Vercel

1. Pousser le dépôt sur GitHub (dépôt privé), branche `main`. Demander à Mohamed de se connecter
   lui-même (ne jamais manipuler ses identifiants).
2. Sur vercel.com → Add New Project → importer le dépôt (framework Next.js détecté, aucune option à changer).
3. Variables d'environnement : `NEXT_PUBLIC_SITE_URL` = URL finale (ex. `https://abououaiss.ma`).
4. Domaine : Settings → Domains → ajouter le domaine, puis configurer les DNS chez le registrar
   (enregistrement A `76.76.21.21` pour la racine, CNAME `cname.vercel-dns.com` pour `www` —
   suivre les valeurs exactes affichées par Vercel).
5. Après mise en ligne : relancer `/verifier` sur l'URL de production, Lighthouse, test WhatsApp sur téléphone.
6. Google : ajouter le site à la fiche Google Business, soumettre `sitemap.xml` dans Search Console.
7. Chaque `git push` sur `main` redéploie automatiquement ; utiliser une branche + preview pour les gros changements.
