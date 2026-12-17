import { siteConfig } from "@/content/site";
import { faqs } from "@/content/faq";

export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "https://exemple.ma";
  return raw.replace(/\/+$/, "");
}

/**
 * Données structurées JSON-LD HealthAndBeautyBusiness (sous-type LocalBusiness)
 * Strictement conforme à la skill seo-local : aucun geo inventé, aucun aggregateRating.
 */
export function localBusinessJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: siteConfig.name,
    description: `${siteConfig.tagline} — ${siteConfig.location.address}`,
    url,
    telephone: siteConfig.contact.phoneIntl,
    email: siteConfig.contact.email,
    foundingDate: "2020-03-01",
    priceRange: "100–150 MAD",
    hasMap: siteConfig.location.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "مفترق الطرق بوميا، جنب كاش بلوس",
      addressLocality: "أوريكة",
      addressRegion: "مراكش-آسفي",
      addressCountry: "MA",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.tiktok,
    ],
  };
}

/**
 * Données structurées JSON-LD FAQPage — uniquement les réponses confirmées (sans [للتأكيد]).
 */
export function faqPageJsonLd() {
  const confirmed = faqs.filter((item) => !item.a.includes("[للتأكيد"));
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: confirmed.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
