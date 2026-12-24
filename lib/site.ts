import type { Metadata } from "next";

export const SITE_NAME = "BlueBerry Marketing";
export const AIML_URL = "https://www.aimarketinglabs.com";
export const AUDIT_CTA = "Get Your Free Marketing Growth Audit";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : "http://localhost:3000";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${SITE_NAME}`;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME} concept preview` }];
  return {
    title: full,
    description,
    // Concept preview: must never compete with the client's live site.
    robots: { index: false, follow: false },
    openGraph: { title: full, description, url: path, siteName: SITE_NAME, type: "website", images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}
