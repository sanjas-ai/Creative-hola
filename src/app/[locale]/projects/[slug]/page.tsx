import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getProject, getProjects, getProjectSlugs, hasTranslation } from "@/lib/content";
import { absoluteUrl, buildMetadata, localePath } from "@/lib/seo";
import { SITE } from "@/data/site";
import ProjectCover from "@/components/ui/ProjectCover";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import Arrow from "@/components/ui/Arrow";
import IntroWords from "@/components/ui/IntroWords";
import ClientRajola from "@/components/tiles/ClientRajola";
import TileField from "@/components/tiles/TileField";
import WarpEdge from "@/components/fx/WarpEdge";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getProjectSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProject(slug, locale);
  if (!project) return {};
  const t = await getTranslations({ locale, namespace: "work" });
  const translated = hasTranslation("projects", slug, locale);
  const meta = buildMetadata({
    locale,
    path: `/projects/${slug}`,
    title: `${project.title} · ${t("caseStudy")}`,
    description: project.description,
    locales: routing.locales.filter((l) => hasTranslation("projects", slug, l)),
    canonicalLocale: translated ? undefined : routing.defaultLocale,
  });
  if (project.cover.src) meta.openGraph = { ...meta.openGraph, images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }] };
  return meta;
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = await getProject(slug, locale);
  if (!project) notFound();
  const t = await getTranslations("work");
  const nav = await getTranslations("nav");
  const all = await getProjects(locale);
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];
  const websiteHref = project.website ? (/^https?:\/\//.test(project.website) ? project.website : `https://${project.website}`) : undefined;

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: absoluteUrl(localePath(locale, `/projects/${slug}`)),
    image: project.cover.src ? absoluteUrl(project.cover.src) : undefined,
    dateCreated: project.year || undefined,
    inLanguage: project.lang,
    creator: { "@id": `${SITE.url}/#organization` },
    keywords: project.scope.join(", "),
    ...(websiteHref ? { about: { "@type": "Organization", name: project.title, url: websiteHref } } : {}),
  };

  return (
    <article>
      <JsonLd data={schema} />

      {/* Hero in the project's own Mallorca pair */}
      <header className={`theme-${project.theme}`}>
        <div className='wrap pb-12 pt-[calc(var(--header-h)+clamp(2.5rem,7vw,5.5rem))] md:pb-16'>
          <Breadcrumbs locale={locale} items={[{ name: nav("home"), href: "/" }, { name: t("pageTitle"), href: "/projects" }, { name: project.title, href: `/projects/${slug}` }]} />
          <div className='mt-10 flex items-center gap-4'>
            <ClientRajola name={project.title} brand={project.accent} className='intro w-12 md:w-14' />
            <p className='intro t-label' style={{ "--d": "0.05s" } as React.CSSProperties}>{t("caseStudy")} · {project.year}</p>
          </div>
          <h1 className='t-giant mt-6 text-hd'><IntroWords text={project.title} delay={0.08} step={0.08} /></h1>
          <div className='grid-12 mt-12 gap-y-10 border-t border-line pt-8'>
            <p className='intro t-lead col-span-12 max-w-[42ch] md:col-span-6' style={{ "--d": "0.3s" } as React.CSSProperties}>{project.description}</p>
            <dl className='intro col-span-12 grid grid-cols-2 gap-x-6 gap-y-6 md:col-span-5 md:col-start-8' style={{ "--d": "0.4s" } as React.CSSProperties}>
              <div><dt className='t-label text-muted'>{t("industry")}</dt><dd className='mt-1.5 font-display font-bold'>{project.industry}</dd></div>
              <div><dt className='t-label text-muted'>{t("year")}</dt><dd className='t-num mt-1.5 font-display font-bold'>{project.year}</dd></div>
              <div className='col-span-2'><dt className='t-label text-muted'>{t("scope")}</dt>
                <dd className='mt-2 flex flex-wrap gap-2'>{project.scope.map((s) => <span key={s} className='t-label border border-line px-2.5 py-1'>{s}</span>)}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className='wrap pb-[calc(var(--gutter)+clamp(28px,4.4vw,64px))]'>
          <ProjectCover project={project} shape='corner' ratio='aspect-[4/3] md:aspect-[2/1]' sizes='100vw' priority reveal={false}
            className='[--corner-x:32%] [--corner-y:43%] md:[--corner-x:24%] md:[--corner-y:48%]' />
        </div>
      </header>

      <section className='warp-host wrap grid-12 gap-y-10 py-[var(--section)]' aria-label={t("caseStudy")}>
        <WarpEdge seed={project.glyph + 0.5} style='shore' />
        <aside className='col-span-12 md:col-span-4 lg:col-span-3'>
          <div className='md:sticky md:top-24'>
            <p className='t-label flex items-center gap-2.5'><span aria-hidden='true' className='inline-block size-2.5 bg-accent' />{t("caseStudy")}</p>
            <p className='t-h3 mt-4'>{project.title}</p>
            <figure className='mt-10 max-w-[15rem]'>
              <ClientRajola name={project.title} brand={project.accent} repeat={2} className='w-full' />
              <figcaption className='mt-3'>
                <span className='t-label block'>{t("rajolaTitle", { name: project.title })}</span>
                <span className='t-label mt-1 block text-muted'>{t("rajolaText")}</span>
              </figcaption>
            </figure>
            {websiteHref && (
              <a href={websiteHref} target='_blank' rel='noopener noreferrer' className='btn mt-8'>
                {websiteHref.replace(/^https?:\/\/(www\.)?/, "")} <Arrow direction='up-right' className='btn-arrow size-4' />
              </a>
            )}
          </div>
        </aside>
        <div className='col-span-12 md:col-span-8 lg:col-span-7 lg:col-start-5'>
          {project.lang !== locale && <p className='t-label mb-8 border-l-4 border-accent pl-4'>{t("onlyEs")}</p>}
          <div className='prose prose-case' lang={project.lang} dangerouslySetInnerHTML={{ __html: project.body }} />
        </div>
      </section>

      {next && next.slug !== slug && (
        <Link href={`/projects/${next.slug}`} className={`group theme-${next.theme} block`}>
          <TileField seed={next.glyph * 31 + 5} cols={24} colsMobile={12} />
          <div className='wrap grid-12 items-end gap-y-10 py-16 md:py-24'>
            <div className='col-span-12 md:col-span-7'>
              <p className='t-label'>{t("next")}</p>
              <p className='t-display mt-5 text-hd transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3'>{next.title}</p>
              <span className='btn btn-solid mt-8'>{t("view")} <Arrow className='btn-arrow size-4' /></span>
            </div>
            <div className='col-span-8 col-start-5 md:col-span-4 md:col-start-9'>
              <ProjectCover project={next} shape='arch' ratio='aspect-[4/5]' sizes='(min-width: 768px) 30vw, 60vw' />
            </div>
          </div>
        </Link>
      )}
    </article>
  );
}
