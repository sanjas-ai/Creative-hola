import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { cache } from "react";
import markdownToHtml from "./markdownToHtml";
import { readingTime, stripHtml } from "./utils";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");

export type Project = {
  slug: string;
  title: string;
  description: string;
  industry: string;
  facts: { label: string; value: string }[];
  scope: string[];
  year: string;
  website?: string;
  screens?: string;
  cover: { src: string; width: number; height: number; alt: string; fit: "cover" | "contain" };
  accent: string;
  /** Section theme for the case-study page (mares | mar | persiana | teula | ink | cala) */
  theme: string;
  /** Rajola motif index used as the project's glyph */
  glyph: number;
  order: number;
  /** Language the content is written in (may differ from requested locale) */
  lang: string;
};

export type TocItem = { id: string; text: string; level: 2 | 3 };

export type Post = {
  slug: string;
  title: string;
  /** Shorter <title> for search results (falls back to title) */
  seoTitle: string;
  description: string;
  /** Longer SEO description (falls back to description) */
  metaDescription: string;
  tags: string[];
  toc: TocItem[];
  /** Q&A pairs found under a "Preguntas frecuentes"/"FAQ" heading → FAQPage schema */
  faq: { q: string; a: string }[];
  date: string;
  /** Last substantial update (falls back to date) */
  updated: string;
  minutes: number;
  lang: string;
  body: string;
};

function listSlugs(dir: string) {
  const full = path.join(ROOT, "markdown", dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".mdx") && !/\.[a-z]{2}\.mdx$/.test(f))
    .map((f) => f.replace(/\.mdx$/, ""));
}

/** Reads `slug.<locale>.mdx` if it exists, otherwise the base (Spanish) file */
const readEntry = cache((dir: string, slug: string, locale: string) => {
  const base = path.join(ROOT, "markdown", dir);
  const localized = path.join(base, `${slug}.${locale}.mdx`);
  const fallback = path.join(base, `${slug}.mdx`);
  if (!/^[a-zA-Z0-9-_]+$/.test(slug)) return null;
  if (locale !== "es" && fs.existsSync(localized)) {
    return { ...matter(fs.readFileSync(localized, "utf8")), lang: locale };
  }
  // German readers get the English version when there is no German one yet
  const english = path.join(base, `${slug}.en.mdx`);
  if (locale === "de" && fs.existsSync(english)) {
    return { ...matter(fs.readFileSync(english, "utf8")), lang: "en" };
  }
  if (!fs.existsSync(fallback)) return null;
  return { ...matter(fs.readFileSync(fallback, "utf8")), lang: "es" };
});

/** Shift markdown headings so the body always starts at <h2> (the page owns <h1>). */
function normalizeHeadings(md: string) {
  const levels = [...md.matchAll(/^(#{1,6})\s/gm)].map((m) => m[1].length);
  if (!levels.length) return md;
  const shift = Math.min(...levels) - 2;
  if (shift === 0) return md;
  return md.replace(/^(#{1,6})(\s)/gm, (_, h: string, sp: string) => "#".repeat(Math.min(6, Math.max(2, h.length - shift))) + sp);
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);

const decode = (s: string) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

/** Add stable ids to h2/h3 (deep links for readers, Google and AI answers) and collect a TOC. */
function withAnchors(html: string) {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, lvl: string, inner: string) => {
    const text = decode(inner.replace(/<[^>]*>/g, "")).trim();
    let id = slugify(text) || "section";
    let n = 2;
    while (used.has(id)) id = `${slugify(text)}-${n++}`;
    used.add(id);
    toc.push({ id, text, level: Number(lvl) as 2 | 3 });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  return { html: out, toc };
}

/** Pull Q&A pairs from a FAQ section in markdown (### question + following paragraph). */
function extractFaq(md: string) {
  const sections = md.split(/^##\s+/m);
  const faqSection = sections.find((s) => /^(preguntas frecuentes|faq|frequently asked|häufige fragen)/i.test(s.trim()));
  if (!faqSection) return [];
  return faqSection
    .split(/^###\s+/m)
    .slice(1)
    .map((block) => {
      const [q, ...rest] = block.split("\n");
      const a = rest.join(" ").replace(/[*_`>#]/g, "").replace(/\[(.*?)\]\(.*?\)/g, "$1").replace(/\s+/g, " ").trim();
      return { q: q.trim(), a };
    })
    .filter((x) => x.q && x.a);
}

const publicFileExists = (src?: string) => !!src && fs.existsSync(path.join(PUBLIC, src));

export const getProjectSlugs = () => listSlugs("projects");
export const getPostSlugs = () => listSlugs("blogs");

const projectSummary = cache((slug: string, locale: string): Project | null => {
  const entry = readEntry("projects", slug, locale);
  if (!entry) return null;
  const d = entry.data;
  const coverSrc = publicFileExists(d.coverImage) ? d.coverImage : "";
  return {
    slug,
    title: d.title,
    description: stripHtml(d.description),
    facts: ["languages", "platform", "locations", "occasions"].filter(label => d[label]).map(label => ({ label, value: String(d[label]) })),
    industry: d.industry ?? "",
    scope: d.ScopeOfWork ?? [],
    year: String(d.year ?? d["año"] ?? ""),
    website: d.website,
    screens: d.screens,
    cover: {
      src: coverSrc,
      width: d.coverWidth ?? 1600,
      height: d.coverHeight ?? 1000,
      alt: d.coverAlt ?? d.title,
      fit: d.coverFit === "contain" ? "contain" : "cover",
    },
    accent: d.accent ?? "#15120e",
    theme: ["mares", "mar", "persiana", "teula", "ink", "cala"].includes(d.theme) ? d.theme : "mares",
    glyph: Number.isInteger(d.glyph) ? d.glyph : 3,
    order: d.order ?? 99,
    lang: entry.lang,
  };
});

export const getProject = cache(async (slug: string, locale: string) => {
  const summary = projectSummary(slug, locale);
  if (!summary) return null;
  const entry = readEntry("projects", slug, locale)!;
  return { ...summary, body: await markdownToHtml(normalizeHeadings(entry.content)) };
});

export const getProjects = cache((locale: string) => {
  const all = getProjectSlugs().map((s) => projectSummary(s, locale));
  return (all.filter(Boolean) as Project[]).sort((a, b) => a.order - b.order);
});

export const getPost = cache(async (slug: string, locale: string, dir: "blogs" | "services" = "blogs"): Promise<Post | null> => {
  const entry = readEntry(dir, slug, locale);
  if (!entry) return null;
  const d = entry.data;
  const md = normalizeHeadings(entry.content);
  const { html, toc } = withAnchors(await markdownToHtml(md));
  const description = stripHtml(d.detail ?? d.description ?? "");
  return {
    slug,
    title: d.title,
    seoTitle: d.seoTitle ?? d.title,
    description,
    metaDescription: stripHtml(d.metaDescription ?? "") || description,
    tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
    toc,
    faq: extractFaq(md),
    date: String(d.date ?? ""),
    updated: String(d.updated ?? d.date ?? ""),
    minutes: readingTime(entry.content),
    lang: entry.lang,
    body: html,
  };
});

export type Service = Post & {
  /** Short service name for nav and cards ("Diseño web") */
  name: string;
  /** schema.org Service serviceType */
  serviceType: string;
  theme: Project["theme"];
  glyph: number;
  order: number;
};

export const getServiceSlugs = () => listSlugs("services");

export const getService = cache(async (slug: string, locale: string): Promise<Service | null> => {
  const post = await getPost(slug, locale, "services");
  if (!post) return null;
  const d = readEntry("services", slug, locale)!.data;
  return {
    ...post,
    name: d.name ?? post.title,
    serviceType: d.serviceType ?? d.name ?? post.title,
    theme: ["mares", "mar", "persiana", "teula", "ink", "cala"].includes(d.theme) ? d.theme : "persiana",
    glyph: Number.isInteger(d.glyph) ? d.glyph : 3,
    order: d.order ?? 99,
  };
});

// Navigation and discovery only need front matter, never rendered articles.
export const getServices = cache((locale: string) => {
  return getServiceSlugs().map(slug => {
    const { data } = readEntry("services", slug, locale)!;
    return {
      slug, name: String(data.name ?? data.title), order: Number(data.order ?? 99),
      glyph: Number(data.glyph ?? 3), project: String(data.project ?? ""), advisory: data.advisory === true,
      description: stripHtml(data.detail ?? data.description ?? ""),
    };
  }).sort((a, b) => a.order - b.order);
});

export const getPosts = cache(async (locale: string) => {
  const all = await Promise.all(getPostSlugs().map((s) => getPost(s, locale)));
  return (all.filter(Boolean) as Post[]).sort((a, b) => b.updated.localeCompare(a.updated));
});

/** Whether an entry has a real translation for the locale */
export function hasTranslation(dir: "projects" | "blogs" | "services", slug: string, locale: string) {
  if (locale === "es") return true;
  return fs.existsSync(path.join(ROOT, "markdown", dir, `${slug}.${locale}.mdx`));
}
