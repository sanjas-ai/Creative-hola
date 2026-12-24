/**
 * Bitácora: the studio's public update log (newest first).
 * Add a line here and it shows on the home page and the Estudio page.
 * `date` can be a full day ("2026-11-30") or just a year ("2024").
 * Only real events: this is proof the studio is active.
 */
export type LogTag = "milestone" | "service" | "content" | "project";

export type LogEntry = {
  date: string;
  tag: LogTag;
  es: string;
  en: string;
  de: string;
  href?: string; // internal route, e.g. "/projects/soqueta"
};

export const LOG: LogEntry[] = [
  { date: "2026-12-01", tag: "content", es: "Comparativa: Next.js vs WordPress para tu negocio", en: "Comparison: Next.js vs WordPress for your business", de: "Vergleich: Next.js vs. WordPress für Ihr Unternehmen", href: "/blog/nextjs-vs-wordpress" },
  { date: "2026-12-01", tag: "content", es: "Guía: cuánto cuesta una página web en Mallorca en 2027", en: "Guide: how much a website costs in Mallorca in 2027", de: "Ratgeber: Was eine Website auf Mallorca 2027 kostet", href: "/blog/cuanto-cuesta-una-pagina-web-en-mallorca" },
  { date: "2026-11-30", tag: "milestone", es: "Nueva web del estudio, diseñada con la paleta de Mallorca", en: "New studio website, designed with the Mallorca palette", de: "Neue Studio-Website, gestaltet mit der Mallorca-Palette" },
  { date: "2026-11-29", tag: "service", es: "Nuevo servicio: GEO y AEO para aparecer en ChatGPT y en el Modo IA de Google", en: "New service: GEO and AEO to show up in ChatGPT and Google AI Mode", de: "Neue Leistung: GEO und AEO für Sichtbarkeit in ChatGPT und im KI-Modus von Google", href: "/services/geo-aeo-mallorca" },
  { date: "2026-11-29", tag: "content", es: "Guía de SEO en Palma de Mallorca actualizada para 2027", en: "SEO in Palma de Mallorca guide updated for 2027", de: "Ratgeber SEO in Palma de Mallorca für 2027 aktualisiert", href: "/blog/seo-en-palma-de-mallorca" },
  { date: "2025-10-14", tag: "content", es: "Publicada la guía de SEO en Palma de Mallorca", en: "Published our guide to SEO in Palma de Mallorca", de: "Unser Ratgeber zu SEO in Palma de Mallorca ist online", href: "/blog/seo-en-palma-de-mallorca" },
  { date: "2024", tag: "project", es: "Web y SEO local para Infinito Pizzeria", en: "Website and local SEO for Infinito Pizzeria", de: "Website und lokales SEO für Infinito Pizzeria", href: "/projects/infinito-pizzeria" },
  { date: "2024", tag: "project", es: "Web y SEO para Soqueta Experiences", en: "Website and SEO for Soqueta Experiences", de: "Website und SEO für Soqueta Experiences", href: "/projects/soqueta" },
];
