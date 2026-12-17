---
trigger: always_on
description: Interdiction d'inventer du contenu — placeholders visibles, pas de promesses médicales
---

# Vérité du contenu (règle la plus importante)

- Seules sources de faits : `docs/01-infos-centre.md`, puis `docs/03-contenu-detaille.md`
  (hors parties `[للتأكيد]`). Rien d'autre.
- **Interdit d'inventer** : avis clients, noms, chiffres, certificats, durées, prix, protocoles,
  témoignages, citations, « +1000 clients satisfaits », etc.
- Toute info absente reste un placeholder visible `[للتأكيد: ...]`, rendu par le composant
  `<Text>` avec la classe `.tbc` (cadre pointillé doré). Ne jamais le cacher ni le remplacer.
- Aucune promesse de guérison ni vocabulaire médical : ne jamais écrire « طبية », « يعالج »,
  « يشفي », « علاج مضمون ». Toujours afficher l'avertissement : « الحجامة والعلاجات الطبيعية
  علاجات تكميلية، ولا تعوّض متابعة الطبيب أو الأدوية الموصوفة. »
- Les contre-indications de la hijama sont toujours visibles en entier sur la page hijama et
  liées depuis le formulaire de réservation.
- Phrases inventées à ne jamais réintroduire : « معقمة ومغلفة وتُفتح أمامك », « القفازات »,
  « رقية بالقرآن في أجواء هادئة », « تدليك طبيعي لراحة العضلات », « زيوت دافئة »,
  « الأدعية المأثورة », « جلسة حجامة متكاملة بأدوات معقمة ».
- Images : uniquement les vraies photos du centre. Jamais d'image générée par IA, de photo
  de stock de personnes, de corps dénudé ou de sang.
- Le texte visible vit dans `src/content/*.ts` ; les composants ne contiennent pas de phrases en dur.
