# Maquettes par page — spécification finale

> Fusion des prompts Google Stitch (v1 → v4). Les corrections des versions récentes sont déjà
> appliquées : c'est la seule spec à suivre. Si Mohamed fournit des captures Stitch, les déposer
> dans `docs/stitch/` : elles servent de référence visuelle, cette spec reste la référence de contenu.
> Textes : toujours depuis `src/content/` (aucun texte en dur).

## Global
- Header collant : logo à droite, menu (الرئيسية، من نحن، الخدمات، العروض، الأسئلة الشائعة، اتصل بنا), bouton « احجز موعدك ».
- Bouton WhatsApp rond flottant en bas à gauche.
- Footer identique partout : logo, slogan, liens rapides, horaires, réseaux (Facebook, Instagram, TikTok), © 2026 مركز أبو أويس.
- Pages service : barre collante mobile en bas (prix + bouton).
- Photos : emplacements neutres `[صورة حقيقية: الواجهة]`, `[صورة حقيقية: غرفة العلاج]`, `[صورة حقيقية: الأدوات المغلّفة]`, `[صورة أبو أويس]` tant que les vraies photos ne sont pas fournies.

## Accueil (`/`) — dans cet ordre
1. **Hero** — titre « الحجامة والعلاجات الطبيعية بخبرة ونظافة وراحة وأمان », sous-titre « علاجات طبيعية تجمع بين الأصالة والمعاصرة — أوريكة، بوميا ». Boutons « احجز موعدك » (teal) et « تواصل عبر واتساب » (vert WA). Fond : lignes topo denses dorées 25 %, photo de salle avec dégradé teal granuleux. 4 badges : « 10 سنوات خبرة » / « أدوات تُستعمل مرة واحدة » / « +30 تقييم 5★ على Google » / « معالِجة خاصة بالنساء ».
2. **زيارتك الأولى خطوة بخطوة** — 6 étapes numérotées verticales reliées par un fil doré (colonne droite) + grande photo en arche avec verre cannelé sur la moitié (colonne gauche, desktop).
3. **Services** — liste d'apothicaire (pas de grille de cartes) : chaque ligne = vignette arche 92×112 avec verre cannelé, nom en Reem Kufi 30px, une ligne de description, pastille contour (قدوم مباشر / بموعد), prix doré à gauche ; lignes séparées par des filets fins. Sous la liste, l'avertissement « علاجات تكميلية » dans un cadre doré fin.
4. **Offre « الحصة الشاملة — 150 درهم »** — bandeau qui se démarque, 4 éléments cochés, ligne « عوض 200 درهم أو أكثر للحجامة والتدليك منفصلين », bouton « احجز الحصة الشاملة ».
5. **نظافتك أولويتنا** — split : photo d'outils emballés / liste à filets dorés.
6. **Propriétaire** — photo demi-largeur, « أبو أويس », grand « 10 » doré + « سنوات خبرة », « في أوريكة منذ 2020 », histoire entre guillemets (placeholder), 3 vignettes certificats (placeholders), lien « تعرّف علينا ».
7. **Chiffres** — 10 سنوات خبرة / 2020 سنة الافتتاح / +30 تقييم 5★ / 3 زبناء كحد أقصى ; chiffres dorés séparés par des filets verticaux.
8. **Jours sunna + horaires** — 3 prochaines dates : date hégirienne dorée (« 17 جمادى الآخرة ») + jour/date grégorien (« الجمعة 27 نونبر »), note « قد يختلف التاريخ بيوم حسب رؤية الهلال في المغرب. », bouton « احجز في يوم مسنون ». Horaires en tableau simple de 3 lignes (tous les jours 9:00–19:00 / الرجال: في أي وقت / النساء: بالموعد مع معالِجة).
9. **Avis** — grand « 5.0 ★ » + « +30 تقييم على Google », cartes « [تقييم حقيقي من Google باسم صاحبه] » en carrousel horizontal (scroll-snap), bouton « شاهد كل التقييمات على Google ».
10. **من قلب أوريكة** — pleine largeur, illustration 5 crêtes + lune pâle, titre et texte teal foncé dans le ciel, « مركز أبو أويس في بوميا، أوريكة — جنب كاش بلوس في مفترق الطرق », bouton « الاتجاهات على Google Maps ».
11. **FAQ** — 4 questions en accordéon + lien « كل الأسئلة ».
12. **Contact + carte** — adresse, téléphone (appel), WhatsApp, carte, « افتح في Google Maps ».
- Supprimés volontairement : « كيف تحجز » (3 étapes), galerie photo, « خدمات قريباً ».

## Hijama (`/services/hijama`)
1. Hero « الحجامة », photo outils, puces « 100 درهم » / « 30 دقيقة » / « قدوم مباشر بدون حجز », boutons réserver + WhatsApp.
2. « ماذا يحدث خلال الجلسة؟ » — 4 étapes verticales.
3. « ماذا ستشعر به؟ » — 3 lignes à filets (الشفط / التشريط / بعد الجلسة).
4. « أنواع الحجامة » — liste + « يختار المعالج النوع المناسب بعد التشخيص. »
5. « قبل الجلسة » + tableau chronologique « بعد الحجامة » (4 lignes).
6. « الآثار بعد الجلسة ».
7. Encadré contre-indications `id="contraindications"` : fond papier, bordure `#8A3B2A`, titre « لا يُنصح بالحجامة لـ », 7 cas, note « في حالة الشك، استشر طبيبك قبل الحجز. »
8. Séances : « الحجامة العلاجية: 3 جلسات » / « الحجامة الوقائية: 3 إلى 4 مرات في السنة ».
9. « ماذا تحضر معك؟ », rappel jours sunna, bloc hygiène, carte offre complète.
10. Barre mobile « 100 درهم » + « احجز الآن » (→ `/booking?service=الحجامة`).

## Massage (`/services/massage`)
Hero avec verre cannelé, puces « ابتداءً من 100 درهم » / « بموعد مسبق » / « معالِجة للنساء ». « المدد والأسعار » en menu à pointillés dorés (30/45/60 min, prix placeholders). Types, huiles (placeholders). « ما يميز التدليك عندنا » : مكان هادئ، نظافة، احترام الخصوصية، معالِجة للنساء. Lien vers l'offre complète. Barre mobile.

## Roqya (`/services/ruqya`)
Ton plus calme : plus de vide, teal + papier, ornement géométrique islamique très discret (au lieu des lignes topo), aucune photo de personnes. Puces « بموعد مسبق » / « المدة حسب الحالة » / « السعر يُحدد بعد التشخيص ». « مراحل العلاج » (3 étapes). « الحالات » : المس، السحر، الحسد، العين — بإذن الله. Durée première séance, programme (placeholders). « التزاماتنا » liste à filets. Boutons « احجز موعدك » + « استفسر عبر واتساب ».

## Offre complète (`/offers/comprehensive`)
Hero teal profond + lignes topo, « الحصة الشاملة », grand « 150 درهم » doré, « أربع علاجات في حصة واحدة — المدة الإجمالية [..] دقيقة ». Parcours de 4 étapes avec durée. « لماذا هي أوفر؟ » : 100 + 100 = plus de 200 درهم → 150 درهم. Lien contre-indications. Barre mobile « 150 درهم » + « احجز الحصة الشاملة ».

## À propos (`/about`)
Hero façade + dégradé teal granuleux, « مركز أبو أويس — في أوريكة منذ 2020 ». « قصتنا » asymétrique, photo débordant la section. « التكوين والشهادات » (cartes papier). Chiffres dorés (2020 / 10 / [..] جلسة / +30). « المعالِجة » (nom placeholder, « استقبال النساء بالموعد »). « مبادئنا » en liste à filets (4 principes). Bande « من قلب أوريكة ».

## Réservation (`/booking`)
Carte papier bordure fine. Ligne de réassurance « سنتواصل معك على واتساب لتأكيد الموعد — لا دفع مسبق. ». Avis : « الحجامة للرجال: يمكنكم القدوم مباشرة، والحجز مفضل » / « النساء: الاستقبال بالموعد مع معالِجة ». Champs : الاسم الكامل، رقم الهاتف (06XXXXXXXX)، الخدمة (4 options)، الجنس (bascule رجل/امرأة → note « سيتم استقبالك من طرف معالِجة »)، اليوم، الساعة (puces 09:00–19:00)، ملاحظة، case « اطلعت على موانع الحجامة وتعليمات ما قبل الجلسة » (lien). Encart du service choisi. Bouton vert « إرسال الحجز عبر واتساب », secondaire « أو اتصل بنا 0677306373 ».
**Succès** : lignes topo en fond, coche teal, « تم تجهيز طلبك! سيتم فتح واتساب لإرسال الرسالة », récapitulatif façon reçu (pointillés), bloc « تذكير قبل الجلسة », bouton « العودة للرئيسية ».

## FAQ (`/faq`)
Barre de recherche + accordéon groupé sous 4 titres dorés (عن الحجامة / قبل وبعد الجلسة / النساء / الحجز والأسعار), filets dorés, pas de cartes. Carte finale « لم تجد جوابك؟ » + WhatsApp.

## Contact (`/contact`)
Bande Ourika en haut, liste à filets (téléphone, WhatsApp, adresse, e-mail), horaires en tableau, « كيف تصل » (من مراكش [..] دقيقة / جنب كاش بلوس / موقف السيارات [..]), carte + bouton itinéraire, réseaux, CTA réserver.
