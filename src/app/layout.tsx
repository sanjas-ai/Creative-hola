import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import LayoutChrome from "./components/layout/chrome";
import ScrollToTop from "./components/scroll-to-top";
import { SITE } from "@/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Agencia de Diseño Web y SEO en Palma de Mallorca`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Agencia de Diseño Web y SEO en Palma de Mallorca`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  description: SITE.description,
  areaServed: ["Palma de Mallorca", "Mallorca", "Islas Baleares"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Palma de Mallorca",
    addressRegion: "Islas Baleares",
    addressCountry: "ES",
  },
  knowsAbout: ["Diseño web", "Desarrollo web", "SEO", "SEO local", "GEO", "AEO"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='es'>
      <body className={manrope.className}>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <LayoutChrome>{children}</LayoutChrome>
        <ScrollToTop />
      </body>
    </html>
  );
}
