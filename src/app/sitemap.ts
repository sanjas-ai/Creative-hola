import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { getBlogsSlugs, getBlogsBySlug } from "@/lib/blogmarkdown";
import { getPostSlugs } from "@/lib/markdown";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ["", "/about", "/projects", "/blog", "/contact", "/privacy-policy", "/terms-and-conditions"].map(
    (path) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const blogs = getBlogsSlugs().map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const blog = getBlogsBySlug(slug, ["date"]);
    const date = blog?.date ? new Date(blog.date) : now;
    return {
      url: `${SITE.url}/blog/${slug}`,
      lastModified: isNaN(date.getTime()) ? now : date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  const projects = getPostSlugs().map((file) => ({
    url: `${SITE.url}/projects/${file.replace(/\.mdx$/, "")}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogs, ...projects];
}
