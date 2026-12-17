---
name: reservation-whatsapp
description: Formulaire de réservation qui envoie la demande du client sur le WhatsApp du centre (wa.me, sans backend), avec validation zod et écran de succès. Utiliser pour l'étape 4.
---

# Réservation via WhatsApp

## `src/lib/whatsapp.ts`
- `whatsappLink(message?)` → `https://wa.me/212677306373?text=${encodeURIComponent(message)}`.
- `bookingMessage(b)` → lignes jointes par `\n` :
  ```
  السلام عليكم، أريد حجز لخدمة <service>

  الاسم: …
  الهاتف: …
  الخدمة: …
  رجل/امرأة: …
  اليوم: …        (si renseigné)
  الساعة: …       (si renseigné)
  ملاحظة: …       (si renseignée)
  ```
- `timeSlots()` → créneaux de 30 min de 09:00 à 18:30 (depuis `site.booking`).

## Schéma zod
- `name` ≥ 2 caractères — « المرجو كتابة الاسم الكامل »
- `phone` : `/^(?:\+212|0)[5-7]\d{8}$/` — « رقم الهاتف غير صحيح (مثال: 06XXXXXXXX) »
- `service` : `z.enum(bookingServices)` ; `gender` : `z.enum(["رجل","امرأة"])`
- `date`, `time`, `note` (≤ 500) optionnels ; `agree: z.literal(true)` avec message arabe.
- Messages d'erreur en arabe (zod 4 : option `{ message }` / `{ error }`).

## Composant `BookingForm` (client)
- react-hook-form + `zodResolver`. Pour lire des valeurs, utiliser **`useWatch`** (et non `watch()`,
  qui empêche l'optimisation du React Compiler et déclenche un avertissement ESLint).
- Pré-sélection : la page `/booking` lit `searchParams` (Promise) et passe `defaultService`.
  Avec Cache Components, lire `searchParams` dans un composant enveloppé de `<Suspense>`.
- Genre en bascule segmentée (radios masqués) ; si « امرأة » → « سيتم استقبالك من طرف معالِجة ».
- Encart du service choisi : prix + durée (+ « قبل الجلسة: الصيام ساعتين » pour الحجامة).
- Créneaux en puces `dir="ltr"` ; date `type="date"` avec `min` = aujourd'hui (calcul client).
- Soumission : `window.open(whatsappLink(bookingMessage(data)), "_blank", "noopener,noreferrer")`,
  puis afficher l'écran de succès (récapitulatif façon reçu, rappel avant séance, bouton
  « إعادة فتح واتساب » au cas où le pop-up est bloqué, « العودة للرئيسية »).
- Lien secondaire `tel:+212677306373`.

## Test
- Remplir avec un vrai numéro, vérifier sur téléphone que WhatsApp s'ouvre avec le message lisible
  (arabe, sauts de ligne). Tester erreurs de validation au clavier et lecteur d'écran.
