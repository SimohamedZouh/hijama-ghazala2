import { siteConfig } from "@/content/site";

/**
 * Libellés des pages FAQ (/faq) et Contact (/contact)
 * Sources : docs/01-infos-centre.md, docs/03-contenu-detaille.md (§6–7) et docs/04-maquettes-pages.md
 */

export const faqPageContent = {
  metadata: {
    title: "الأسئلة الشائعة",
    description: "أجوبة واضحة حول الحجامة، قبل وبعد الجلسة، استقبال النساء، والحجز والأسعار في مركز أبو أويس بأوريكة، مراكش.",
  },
  hero: {
    title: "الأسئلة الشائعة",
    subtitle: "كل ما تود معرفته قبل زيارتك الأولى لمركز أبو أويس.",
  },
  search: {
    label: "ابحث في الأسئلة",
    placeholder: "ابحث بكلمة مفتاحية (مثلاً: الصيام، النساء، السعر...)",
    empty: "لم نجد سؤالاً يطابق بحثك. يمكنك مراسلتنا مباشرة على واتساب.",
  },
  notFoundCard: {
    title: "لم تجد جوابك؟",
    subtitle: "تواصل معنا مباشرة عبر واتساب وسنجيبك بكل وضوح.",
    whatsappCta: "اسألنا على واتساب",
    whatsappMessage: "السلام عليكم، لدي استفسار حول خدمات المركز",
    bookingCta: "احجز موعدك",
  },
} as const;

export const contactPageContent = {
  metadata: {
    title: "اتصل بنا",
    description: `${siteConfig.name} — ${siteConfig.location.address} (ضواحي مراكش). الهاتف وواتساب: ${siteConfig.contact.phoneDisplay}.`,
  },
  hero: {
    title: "اتصل بنا",
    subtitle: siteConfig.location.address,
  },
  infoTitle: "معلومات التواصل",
  infoLabels: {
    phone: "الهاتف",
    whatsapp: "واتساب",
    whatsappText: "تواصل عبر واتساب",
    address: "العنوان",
    email: "البريد الإلكتروني",
  },
  hoursTitle: "أوقات العمل",
  directions: {
    title: "كيف تصل إلينا",
    rows: [
      { label: "من مراكش", value: siteConfig.location.fromMarrakech },
      { label: "علامة مميزة", value: siteConfig.location.landmark },
    ],
  },
  map: {
    title: "الموقع على الخريطة",
    showMap: "عرض الخريطة",
    openMaps: "الاتجاهات على Google Maps",
  },
  socialTitle: "تابعنا",
  socialLinks: [
    { name: "فيسبوك", href: siteConfig.social.facebook },
    { name: "إنستغرام", href: siteConfig.social.instagram },
    { name: "تيك توك", href: siteConfig.social.tiktok },
  ],
  cta: {
    title: "احجز موعدك بسهولة",
    subtitle: siteConfig.booking.reassurance,
    bookCta: "احجز موعدك",
    whatsappCta: "راسلنا على واتساب",
  },
} as const;
