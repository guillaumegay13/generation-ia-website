import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Anton, Figtree } from "next/font/google";
import "./globals.css";
import MilestoneBanner from "./components/MilestoneBanner";
import { SITE_NAME, SITE_TAGLINE, SITE_URL, alternatesFor } from "@/lib/site";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: alternatesFor("/"),
  title: {
    default: "Génération IA : le podcast francophone sur l'intelligence artificielle",
    template: "%s | Génération IA",
  },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  authors: [{ name: "Guillaume Gay", url: SITE_URL }],
  creator: "Guillaume Gay",
  keywords: [
    "podcast IA",
    "podcast intelligence artificielle",
    "podcast IA français",
    "IA générative",
    "ChatGPT",
    "Claude",
    "agents IA",
    "actualité IA",
    "Guillaume Gay",
  ],
  category: "technology",
  openGraph: {
    title: SITE_NAME,
    siteName: SITE_NAME,
    url: "/",
    description: SITE_TAGLINE,
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Génération IA, le podcast francophone sur l'IA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Génération IA",
    description: SITE_TAGLINE,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${figtree.variable} ${anton.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <MilestoneBanner />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
