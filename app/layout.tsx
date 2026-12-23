import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const title = "KLYNTAP — Tek dokunuş. Her bağlantı.";
const description = "Fiziksel dünyayı yönetilebilir dijital bağlantılara dönüştüren NFC platformu.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s — KLYNTAP",
  },
  description,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "KLYNTAP",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "KLYNTAP",
  url: SITE_URL,
  description,
  inLanguage: "tr",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
