import {
  comprehensiveOffer,
  massageDetails,
  ruqyaDetails,
  services,
} from "@/content/services";
import { siteConfig } from "@/content/site";

const massageService = services[1];
const ruqyaService = services[2];

/**
 * Contenu et libellés des pages Massage, Roqya et Offre complète
 * Sources : docs/01-infos-centre.md, docs/03-contenu-detaille.md (§3–5) et docs/04-maquettes-pages.md
 */

export const massagePageContent = {
  metadata: {
    title: "التدليك العلاجي في أوريكة",
    description: `${massageService.summary} — ابتداءً من 100 درهم في أوريكة، بوميا (ضواحي مراكش).`,
  },
  hero: {
    title: massageService.name,
    summary: massageService.summary,
    photo: "/images/salles/room-1.jpg",
    pills: [massageDetails.priceStarting, "بموعد مسبق", "معالِجة للنساء"] as const,
    bookCta: "احجز موعدك",
    whatsappCta: "تواصل عبر واتساب",
    bookingHref: `/booking?service=${encodeURIComponent(massageService.name)}`,
    whatsappMessage: "السلام عليكم، أريد الاستفسار عن التدليك العلاجي",
  },
  prices: {
    title: "المدد والأسعار",
    items: massageDetails.prices,
  },
  details: {
    typesTitle: "أنواع التدليك",
    typesText: massageDetails.types,
    oilsTitle: "الزيوت المستعملة",
    oilsText: massageDetails.oils,
    suitableTitle: "لمن يناسب التدليك العلاجي؟",
    suitableText: massageDetails.suitableFor,
  },
  features: {
    title: "ما يميز التدليك عندنا",
    items: massageDetails.features,
  },
  offerBanner: {
    badge: "عرض دائم",
    detailsCta: "تفاصيل الحصة الشاملة",
    bookCta: "احجز الحصة الشاملة",
  },
  stickyBar: {
    price: massageDetails.priceStarting,
    buttonText: "احجز الآن",
    bookingHref: `/booking?service=${encodeURIComponent(massageService.name)}`,
  },
} as const;

export const ruqyaPageContent = {
  metadata: {
    title: "الرقية الشرعية في أوريكة",
    description: `${ruqyaService.summary} — بموعد مسبق في أوريكة، بوميا (ضواحي مراكش).`,
  },
  hero: {
    title: ruqyaService.name,
    summary: ruqyaService.summary,
    pills: [ruqyaDetails.bookingMode, "المدة حسب الحالة", "السعر يُحدد بعد التشخيص"] as const,
    bookCta: "احجز موعدك",
    whatsappCta: "استفسر عبر واتساب",
    stickyPrice: "يُحدد بعد التشخيص",
    bookingHref: `/booking?service=${encodeURIComponent(ruqyaService.name)}`,
    whatsappMessage: "السلام عليكم، أريد الاستفسار عن الرقية الشرعية",
  },
  steps: {
    title: "مراحل العلاج",
    items: ruqyaDetails.steps,
  },
  cases: {
    title: "الحالات",
    text: ruqyaDetails.cases,
  },
  practical: {
    firstSessionTitle: "مدة الجلسة الأولى",
    firstSessionText: ruqyaDetails.firstSessionDuration,
    programTitle: "البرنامج العلاجي",
    programText: ruqyaDetails.programContent,
    priceTitle: "الثمن",
    priceText: ruqyaDetails.priceText,
  },
  commitments: {
    title: "التزاماتنا",
    items: ruqyaDetails.commitments,
  },
  ctaBlock: {
    title: "هل تود الاستفسار أو تحديد موعد؟",
    subtitle: siteConfig.booking.reassurance,
  },
} as const;

export const comprehensivePageContent = {
  metadata: {
    title: `${comprehensiveOffer.name} (${comprehensiveOffer.price})`,
    description: `${comprehensiveOffer.summary} — ${comprehensiveOffer.price} في أوريكة، بوميا (ضواحي مراكش).`,
  },
  hero: {
    badge: "عرض دائم",
    title: comprehensiveOffer.name,
    price: comprehensiveOffer.price,
    subtitlePrefix: "أربع علاجات في حصة واحدة — المدة الإجمالية",
    totalDuration: comprehensiveOffer.totalDuration,
    bookCta: "احجز الحصة الشاملة",
    whatsappCta: "تواصل عبر واتساب",
    bookingHref: `/booking?service=${encodeURIComponent(comprehensiveOffer.name)}`,
    whatsappMessage: "السلام عليكم، أريد حجز الحصة الشاملة",
  },
  steps: {
    title: "مراحل الحصة الشاملة",
    items: comprehensiveOffer.steps,
    explanationTitle: "نبذة عن الفوطة النارية وتقويم العمود الفقري",
    explanationText: comprehensiveOffer.explanation,
  },
  whyBetter: {
    title: "لماذا هي أوفر؟",
    text: comprehensiveOffer.whyBetter,
    rows: [
      { label: "الحجامة وحدها", value: "100 درهم" },
      { label: "التدليك العلاجي وحده", value: "ابتداءً من 100 درهم" },
      { label: "المجموع منفصلين", value: "أكثر من 200 درهم" },
      { label: "الحصة الشاملة (4 علاجات)", value: "150 درهم", highlight: true },
    ],
  },
  contraindicationsNote: {
    title: "قبل الحجز",
    text: "بما أن الحصة الشاملة تتضمن الحجامة، يُرجى الاطلاع على موانع الحجامة وتعليمات ما قبل الجلسة (الصيام ساعتين).",
    linkText: "اطلع على موانع الحجامة",
    href: "/services/hijama#contraindications",
    disclaimer: siteConfig.disclaimer,
  },
  stickyBar: {
    price: comprehensiveOffer.price,
    buttonText: "احجز الحصة الشاملة",
    bookingHref: `/booking?service=${encodeURIComponent(comprehensiveOffer.name)}`,
  },
} as const;
