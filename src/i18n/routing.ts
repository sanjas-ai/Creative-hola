import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en", "de"],
  defaultLocale: "es",
  // Spanish has no prefix (/proyectos); English and German live under /en and /de
  localePrefix: "as-needed",
  // No automatic redirects by browser language (Google's recommendation);
  // visitors switch with the ES / EN control.
  localeDetection: false,
  // Localized URLs. Keys are the internal routes (the app/[locale] folders).
  pathnames: {
    "/": "/",
    "/services": { es: "/servicios", en: "/services", de: "/leistungen" },
    "/services/[slug]": { es: "/servicios/[slug]", en: "/services/[slug]", de: "/leistungen/[slug]" },
    "/pricing": { es: "/precios", en: "/pricing", de: "/preise" },
    "/projects": { es: "/proyectos", en: "/projects", de: "/projekte" },
    "/projects/[slug]": { es: "/proyectos/[slug]", en: "/projects/[slug]", de: "/projekte/[slug]" },
    "/about": { es: "/estudio", en: "/about", de: "/studio" },
    "/blog": "/blog",
    "/blog/[slug]": "/blog/[slug]",
    "/contact": { es: "/contacto", en: "/contact", de: "/kontakt" },
    "/privacy-policy": { es: "/politica-de-privacidad", en: "/privacy-policy", de: "/datenschutz" },
    "/terms-and-conditions": { es: "/terminos-y-condiciones", en: "/terms-and-conditions", de: "/agb" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathname = keyof typeof routing.pathnames;

const templates = Object.keys(routing.pathnames) as Pathname[];
const toRegex = (t: string) => new RegExp(`^${t.replace(/\[(\w+)\]/g, "(?<$1>[^/]+)")}$`);

/** "/projects/soqueta" → { pathname: "/projects/[slug]", params: { slug: "soqueta" } } */
export function matchInternal(path: string): { pathname: Pathname; params?: Record<string, string> } | null {
  const [clean] = path.split(/[?#]/);
  for (const t of templates) {
    const m = clean.match(toRegex(t));
    if (m) return { pathname: t, ...(m.groups ? { params: { ...m.groups } } : {}) };
  }
  return null;
}

/** Internal path → public path for a locale, without the locale prefix ("/projects/x" → "/proyectos/x" in es) */
export function localizePath(locale: string, path: string) {
  const hit = matchInternal(path);
  if (!hit) return path;
  const entry = routing.pathnames[hit.pathname] as string | Record<string, string>;
  let out = typeof entry === "string" ? entry : entry[locale] ?? hit.pathname;
  for (const [k, v] of Object.entries(hit.params ?? {})) out = out.replace(`[${k}]`, v);
  const suffix = path.slice(path.split(/[?#]/)[0].length);
  return out + suffix;
}
