import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

const PUBLIC_ROUTES = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/services/hijama", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/massage", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/ruqya", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/offers/comprehensive", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/booking", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return PUBLIC_ROUTES.map((route) => ({
    url: `${base}${route.path || "/"}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
