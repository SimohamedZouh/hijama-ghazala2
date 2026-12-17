# اتجاه التصميم — «عطّار من الأطلس» (Atlas apothecary)

الهدف: موقع لا يبدو مولّداً بالذكاء الاصطناعي، مرتبط بالمكان (أوريكة، الأطلس) وبالمهنة (الحجامة والطب التقليدي).

## الأساليب المعتمدة
| الأسلوب | أين يُستعمل |
|---|---|
| Topographic lines (خطوط التضاريس) | الأسلوب المميز: خطوط جبال الأطلس ووادي أوريكة بالذهبي (شفافية 20–25%) في الهيرو، خلف العناوين، وكفواصل. شبكة كثيفة: 25–30 خطاً مغلقاً، 1px. في الأقسام التيل الغامقة: خطوط كريمية 15% |
| Paper texture (ملمس الورق) | خلفية الموقع كاملة (#F3EDE2) — بدون أبيض صافٍ |
| Grainy gradients + Noise texture | حبيبات خفيفة فوق الخلفيات والتدرجات لإزالة الإحساس الاصطناعي |
| Monochrome landscapes | قسم «من قلب أوريكة»: رسم طبقات جبال (5 طبقات من #9DBEC1 إلى #0B3F49) + قمر باهت |
| Fluted glass (زجاج مضلّع) | فوق صور الغرف — يوحي بالخصوصية (قسم النساء، الرقية) |
| Blurred photos | تحويل صور الهاتف متوسطة الجودة إلى خلفيات جميلة |

## الأساليب المستبعدة
Iridescent 3D، ASCII art، Pixel mosaic، Dot matrix، Lens distortion، Blueprint grids، Dithered images، Thermal gradients، Water caustics، Halftone، Felt texture، Grass texture، Impressionist paintings، Cloudy sky، Stippled gradients.

## الألوان (من الشعار)
| Token | Valeur | Usage |
|---|---|---|
| teal | #0B5563 | primaire, titres, boutons |
| teal-deep | #0B3F49 | sections sombres, footer |
| gold | #B08D3C | ornements, lignes topo, prix, séparateurs |
| leaf | #7CB518 | toutes petites touches seulement |
| paper | #F3EDE2 | fond |
| ink | #1B2A2F | texte |
| line | #D9CFBF | bordures 1px |
| wa | #25D366 | boutons WhatsApp |
| caution | #8A3B2A | encadré contre-indications (pas de rouge vif) |

## الخطوط والتخطيط
- العناوين: Reem Kufi — النص: Tajawal 17px، تباعد أسطر واسع
- تخطيط غير متماثل، صور تتجاوز حدود الأقسام، مساحات واسعة (80px desktop / 56px mobile بين الأقسام)
- تناوب الأقسام: (أ) صورة + نص غير متماثل، (ب) شريط صورة بعرض الشاشة مع نص، (ج) لائحة نصية بفواصل ذهبية رفيعة بدل البطاقات
- البطاقات المتبقية: بدون ظلال، حدود 1px #D9CFBF، زوايا 8px، خلفية ورقية
- صور مصغّرة على شكل قوس (أعلى دائري)، 92×112 في لائحة الخدمات
- أيقونات رفيعة (lucide، strokeWidth 1.5)، تيل، وقليلة

## ممنوع
لمعان 3D، تدرجات نيون، أشكال blob، بطاقات زجاجية glassmorphism، ظلال، أيقونات عامة كثيرة، emoji، صور مولّدة بالذكاء الاصطناعي، صور أجساد عارية أو دم، تقييمات مخترعة، كلمة «طبية».

## ملاحظة تنفيذ
هذه التأثيرات تُنفّذ بالكود (SVG/CSS) وليس كصور، لتبقى خفيفة ودقيقة. الصور الحقيقية للمركز تبقى واضحة، والتأثيرات حولها فقط.
