import { siteConfig } from "@/content/site";

/**
 * Contenu de la page « من نحن » (/about)
 * Sources : docs/01-infos-centre.md, docs/03-contenu-detaille.md (§1.ج) et docs/04-maquettes-pages.md (§ À propos)
 */
export const aboutPageContent = {
  metadata: {
    title: "من نحن",
    description: `${siteConfig.shortName} — في أوريكة، بوميا (ضواحي مراكش) منذ ${siteConfig.openedYear}. ${siteConfig.intro}`,
  },
  hero: {
    title: `${siteConfig.shortName} — في أوريكة منذ ${siteConfig.openedYear}`,
    subtitle: siteConfig.intro,
    photo: "/images/facade/facade-1.jpg",
  },
  story: {
    title: "قصتنا",
    bio: "أبو أويس، معالج بالحجامة والطب البديل منذ 10 سنوات، وصاحب المركز في أوريكة منذ مارس 2020.",
    distinction: siteConfig.distinction,
    quote: siteConfig.owner.story,
    photo: "/images/therapeute/abou-ouaiss.jpg",
  },
  formation: {
    title: "التكوين والشهادات",
    summary: siteConfig.owner.formation,
  },
  stats: [
    { number: String(siteConfig.openedYear), label: "سنة الافتتاح" },
    { number: String(siteConfig.owner.experienceYears), label: "سنوات خبرة" },
    { number: String(siteConfig.booking.maxSimultaneous), label: "زبناء كحد أقصى" },
    { number: siteConfig.reviews.googleCount, label: "تقييم 5★ على Google" },
  ] as const,
  femaleTherapist: {
    title: "المعالِجة",
    badge: "استقبال النساء بالموعد",
    note: siteConfig.femaleTherapist.note,
    photo: "/images/salles/room-1.jpg",
    cta: "احجز موعدك",
  },
  principles: {
    title: "مبادئنا",
    items: siteConfig.principles,
    disclaimer: siteConfig.disclaimer,
  },
} as const;
