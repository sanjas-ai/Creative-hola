import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { absoluteUrl, localePath } from "@/lib/seo";
import { getPost, getPostSlugs, getProjectSlugs, getServiceSlugs, hasTranslation } from "@/lib/content";

type Entry = MetadataRoute.Sitemap[number];

function entry(path: string, locales: readonly string[], opts: Partial<Entry> = {}): Entry[] {
  const languages = Object.fromEntries(locales.map((l) => [l, absoluteUrl(localePath(l, path))]));
  return locales.map((l) => ({ url: absoluteUrl(localePath(l, path)), alternates: { languages }, ...opts }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const all = routing.locales;
  const pages = ["/", "/services", "/pricing", "/projects", "/about", "/blog", "/contact"].flatMap((p) =>
    entry(p, all, { changeFrequency: "monthly", priority: p === "/" ? 1 : 0.8 })
  );
  const legal = ["/privacy-policy", "/terms-and-conditions"].flatMap((p) => entry(p, all, { changeFrequency: "yearly", priority: 0.2 }));
  const services = getServiceSlugs().flatMap((slug) =>
    entry(`/services/${slug}`, all.filter((l) => hasTranslation("services", slug, l)), { changeFrequency: "monthly", priority: 0.9 })
  );
  const projects = getProjectSlugs().flatMap((slug) =>
    entry(`/projects/${slug}`, all.filter((l) => hasTranslation("projects", slug, l)), { changeFrequency: "yearly", priority: 0.7 })
  );
  const posts = (
    await Promise.all(
      getPostSlugs().map(async (slug) => {
        const post = await getPost(slug, routing.defaultLocale);
        const date = post?.updated ? new Date(post.updated) : undefined;
        return entry(`/blog/${slug}`, all.filter((l) => hasTranslation("blogs", slug, l)), {
          changeFrequency: "yearly",
          priority: 0.6,
          ...(date && !isNaN(+date) ? { lastModified: date } : {}),
        });
      })
    )
  ).flat();
  return [...pages, ...services, ...projects, ...posts, ...legal];
}
