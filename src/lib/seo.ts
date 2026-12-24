import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { localizePath, routing, type Locale } from "@/i18n/routing";

/** Public path for a locale ("/" + es → "/", "/blog" + en → "/en/blog") */
export function localePath(locale: Locale | string, path = "/") {
  const local = localizePath(locale, path);
  const clean = local === "/" ? "" : local;
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
}

export const absoluteUrl = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

type MetaInput = {
  locale: Locale | string;
  path: string;
  title: string;
  description: string;
  /** Locales that really have this page translated (defaults to all) */
  locales?: readonly string[];
  /** Point canonical to another locale (untranslated content) */
  canonicalLocale?: string;
  type?: "website" | "article";
  publishedTime?: string;
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

export function buildMetadata({
  locale,
  path,
  title,
  description,
  locales = routing.locales,
  canonicalLocale,
  type = "website",
  publishedTime,
  absoluteTitle,
  noIndex,
}: MetaInput): Metadata {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = absoluteUrl(localePath(l, path));
  if (locales.includes(routing.defaultLocale)) {
    languages["x-default"] = absoluteUrl(localePath(routing.defaultLocale, path));
  }
  const canonical = absoluteUrl(localePath(canonicalLocale ?? locale, path));
  const ogImage = absoluteUrl(localePath(locale, "/og"));

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type,
      url: canonical,
      siteName: SITE.name,
      title,
      description,
      locale: ({ es: "es_ES", en: "en_GB", de: "de_DE" } as Record<string, string>)[locale] ?? "es_ES",
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.name }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
