import type { MetadataRoute } from "next";

// Concept preview: block all crawling. Remove this rule only when the site replaces the live one.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
