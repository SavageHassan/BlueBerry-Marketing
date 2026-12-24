import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/audit", "/contact", ...SERVICES.map((s) => `/services/${s.slug}`)].map((path) => ({ url: SITE_URL + path }));
}
