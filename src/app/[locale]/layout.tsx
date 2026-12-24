import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SITE } from "@/data/site";
import { buildMetadata, absoluteUrl, localePath } from "@/lib/seo";
import { display, sans } from "../fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/motion/MotionProvider";
import TileTransition from "@/components/motion/TileTransition";
import JsonLd from "@/components/ui/JsonLd";
import "../globals.css";
import FloatingBooking from "@/components/ui/FloatingBooking";
import Analytics from "@/components/analytics/Analytics";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#f3eee4",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE.url),
    applicationName: SITE.name,
    title: { default: t("title"), template: `%s · ${SITE.name}` },
    formatDetection: { telephone: false },
    ...buildMetadata({ locale, path: "/", title: t("title"), description: t("description"), absoluteTitle: true }),
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const meta = await getTranslations("meta");
  // Only ship the strings client components need
  const all = await getMessages();
  const clientMessages = { nav: all.nav, contact: all.contact, founder: all.founder };

  const org = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        email: SITE.email,
        logo: absoluteUrl("/icon.svg"),
        description: meta("description"),
        areaServed: [{ "@type": "City", name: "Palma de Mallorca" }, { "@type": "AdministrativeArea", name: "Islas Baleares" }],
        address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country },
        knowsAbout: ["Web design", "Web development", "Art direction", "SEO", "Local SEO", "Generative Engine Optimization", "Answer Engine Optimization"],
        knowsLanguage: ["es", "en", "de"],
        founder: { "@id": `${SITE.url}/#founder` },
        ...(SITE.social.length ? { sameAs: SITE.social.map((s) => s.href) } : {}),
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/#founder`,
        name: SITE.founder.name,
        jobTitle: locale === "en" ? "Founder · Web developer" : locale === "de" ? "Gründer · Webentwickler" : "Fundador · Desarrollador web",
        image: absoluteUrl(SITE.founder.image),
        url: absoluteUrl(localePath(locale, "/about")) + "#founder",
        worksFor: { "@id": `${SITE.url}/#organization` },
        knowsAbout: ["Web development", "React", "Next.js", "GSAP", "AWS", "AI automation", "SEO"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        inLanguage: ["es", "en", "de"],
        publisher: { "@id": `${SITE.url}/#organization` },
      },
    ],
  };

  return (
    <html lang={locale} className={`${display.variable} ${sans.variable} theme-mares`} suppressHydrationWarning>
      <body id='top'>
        <div aria-hidden='true' className='grain' />
        <a href='#main' className='t-label fixed left-4 top-4 z-[80] -translate-y-24 bg-ink px-4 py-3 text-mares transition-transform focus:translate-y-0'>
          {t("skip")}
        </a>
        <NextIntlClientProvider messages={clientMessages}>
          <Header />
          <main id='main' tabIndex={-1} className='outline-none'>
            {children}
          </main>
          <Footer locale={locale} />
          <FloatingBooking />
          <MotionProvider />
          <TileTransition />
        </NextIntlClientProvider>
        <JsonLd data={org} />
        <Analytics />
      </body>
    </html>
  );
}
