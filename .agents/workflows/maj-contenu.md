---
description: Intégrer une information confirmée par le propriétaire (remplace un placeholder [للتأكيد])
---

1. Demander à Mohamed de coller l'information confirmée (texte, prix, durée, photo…), si ce n'est pas déjà fait.
2. Trouver le(s) placeholder(s) concerné(s) : `grep -rn "للتأكيد" src/content`.
3. Remplacer **mot pour mot** par l'information fournie, sans reformuler ni enrichir.
4. Mettre à jour `docs/06-points-a-confirmer.md` (cocher le point) — seule modification de `docs/` autorisée ici.
5. Si l'information contredit un fait de `docs/01-infos-centre.md`, le signaler et demander quelle version garder.
6. Si c'est une photo : la placer dans `assets/photos/…`, l'optimiser vers `public/images/…`, remplacer le `PhotoPlaceholder`.
7. `npm run build`, commit `contenu : <sujet>`.
