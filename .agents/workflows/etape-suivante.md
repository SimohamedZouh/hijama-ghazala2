---
description: Exécuter la prochaine étape non cochée de TASKS.md, la vérifier, puis s'arrêter
---

1. Ouvrir `TASKS.md` et trouver la première étape dont des cases ne sont pas cochées.
2. Annoncer : « Étape N — titre » et lister ce qui va être fait.
3. Lire chaque skill et chaque doc cité dans l'étape (en entier).
4. Produire un plan d'implémentation : fichiers à créer/modifier, composants, contenu ajouté dans `src/content/`. Attendre l'accord de Mohamed.
5. Implémenter. Pour les étapes visuelles, procéder section par section et montrer une capture mobile + desktop après chacune.
6. Appliquer la checklist de `.agents/skills/verification-qualite/SKILL.md` (parties pertinentes).
7. `npm run lint` puis `npm run build` : corriger jusqu'à 0 erreur.
8. Cocher les cases faites dans `TASKS.md`, ajouter au « Journal » : date, résumé, points ouverts, nouveaux `[للتأكيد]`.
9. `git add -A && git commit -m "étape N : <titre>"`.
10. S'arrêter et demander : « Je passe à l'étape N+1 ? »
