import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import ProjectIndex from "@/components/work/ProjectIndex";
import Cta from "@/components/home/Cta";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "work" });
  return buildMetadata({ locale, path: "/projects", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("work");
  const projects = await getProjects(locale);

  return (
    <>
      <PageHero label={`${t("label")} (${String(projects.length).padStart(2, "0")})`} title={t("pageTitle")} lead={t("pageLead")} />
      <section className='pb-[var(--section)]' aria-label={t("pageTitle")}>
        <ProjectIndex
          viewLabel={t("view")}
          slot={{ title: t("slotTitle"), text: t("slotText"), cta: t("slotCta") }}
          items={projects.map((p) => ({
            slug: p.slug,
            title: p.title,
            industry: p.industry,
            scope: p.scope,
            year: p.year,
            theme: p.theme,
            glyph: p.glyph,
            accent: p.accent,
            cover: { src: p.cover.src, alt: p.cover.alt, fit: p.cover.fit },
          }))}
        />
      </section>
      <Cta />
    </>
  );
}
