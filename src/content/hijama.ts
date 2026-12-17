import { hijamaDetails, services } from "@/content/services";
import { siteConfig } from "@/content/site";

const hijamaService = services[0];

/**
 * Contenu et libellés de la page الحجامة (/services/hijama)
 * Sources : docs/01-infos-centre.md, docs/03-contenu-detaille.md (§2) et docs/04-maquettes-pages.md (§ Hijama)
 */
export const hijamaPageContent = {
  metadata: {
    title: "الحجامة في أوريكة",
    description: `${hijamaService.summary} — 100 درهم في أوريكة، بوميا (ضواحي مراكش).`,
  },
  hero: {
    title: "الحجامة",
    summary: hijamaService.summary,
    photo: "/images/outils/tool-7.jpg",
    pills: [hijamaDetails.price, hijamaDetails.duration, "قدوم مباشر بدون حجز"] as const,
    bookCta: "احجز موعدك",
    whatsappCta: "تواصل عبر واتساب",
    bookingHref: "/booking?service=%D8%A7%D9%84%D8%AD%D8%AC%D8%A7%D9%85%D8%A9",
  },
  process: {
    title: "ماذا يحدث خلال الجلسة؟",
    steps: hijamaDetails.steps,
  },
  feelings: {
    title: "ماذا ستشعر به؟",
    items: hijamaDetails.feelings,
  },
  types: {
    title: "أنواع الحجامة",
    items: hijamaDetails.types,
    note: "يختار المعالج النوع المناسب بعد التشخيص.",
  },
  beforeAfter: {
    beforeTitle: "قبل الجلسة",
    beforeItems: hijamaDetails.before,
    afterTitle: "بعد الحجامة",
    timeHeader: "الوقت",
    actionHeader: "ماذا تفعل",
    afterRows: hijamaDetails.afterTimeline,
  },
  marks: {
    title: "الآثار بعد الجلسة",
    text: hijamaDetails.marks,
    clothingNote: "يُنصح بارتداء لباس فضفاض ومريح يسهل كشف الظهر أثناء الجلسة.",
  },
  contraindications: {
    title: "لا يُنصح بالحجامة لـ",
    items: hijamaDetails.contraindications,
    consultNote: "في حالة الشك، استشر طبيبك قبل الحجز.",
    disclaimer: siteConfig.disclaimer,
  },
  sessions: {
    title: "كم مرة يُنصح بالحجامة؟",
    therapeuticLabel: "الحجامة العلاجية",
    therapeuticValue: "3 جلسات",
    therapeuticInterval: hijamaDetails.sessions.interval,
    preventiveLabel: "الحجامة الوقائية",
    preventiveValue: "3 إلى 4 مرات في السنة",
  },
  bring: {
    title: "ماذا تحضر معك؟",
    text: hijamaDetails.bring,
  },
  sunnah: {
    crowdNote: hijamaDetails.sunnahCrowdNote,
  },
  offerCard: {
    badge: "عرض دائم",
    detailsCta: "تفاصيل الحصة الشاملة",
    bookCta: "احجز الحصة الشاملة",
  },
  stickyBar: {
    price: hijamaDetails.price,
    buttonText: "احجز الآن",
    bookingHref: "/booking?service=%D8%A7%D9%84%D8%AD%D8%AC%D8%A7%D9%85%D8%A9",
  },
} as const;
