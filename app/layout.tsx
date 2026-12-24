import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/footer";
import GoogleAnalytics from "@/components/google-analytics";
import Header from "@/components/header";
import { MotionProvider } from "@/components/motion";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#122428" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3 focus:text-teal">
          Skip to content
        </a>
        <p className="bg-[#0c191c] px-4 py-1.5 text-center text-sm font-medium text-white">
          Concept preview prepared for {SITE_NAME}
        </p>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <MotionProvider>{children}</MotionProvider>
        </main>
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
