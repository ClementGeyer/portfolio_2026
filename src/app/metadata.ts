import type { Metadata } from "next";
import type { SiteContent } from "@/content/types";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://clementgeyer.com";

export function buildMetadata(c: SiteContent): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: c.path,
      languages: { en: "/", fr: "/fr/", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: "Clément Geyer",
      title: c.meta.title,
      description: c.meta.description,
      url: c.path,
      locale: c.ogLocale,
      alternateLocale: [c.ogLocaleAlternate],
      images: [{ url: "/og.png", width: 1200, height: 630, alt: c.meta.title }],
    },
    twitter: { card: "summary_large_image" },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
      apple: "/apple-touch-icon.png",
    },
  };
}
