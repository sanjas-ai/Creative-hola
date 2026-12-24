import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getServices, getProject, getProjects, getProjectSlugs, hasTranslation } from "@/lib/content";
import { absoluteUrl, buildMetadata, localePath } from "@/lib/seo";
import { SITE } from "@/data/site";
import ProjectScreens from "@/components/work/ProjectScreens";
import ProjectCover from "@/components/ui/ProjectCover";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import Arrow from "@/components/ui/Arrow";
import Image from "next/image";
import ClientRajola from "@/components/tiles/ClientRajola";
import TileField from "@/components/tiles/TileField";
import WarpEdge from "@/components/fx/WarpEdge";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getProjectSlugs();
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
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
  const all = getProjects(locale);
  const related = getServices(locale).find(s => s.project === slug);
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
          <div className="grid-12 my-10 items-center gap-y-8 md:my-14">
            <div className="col-span-12 md:col-span-6">
              <p className="intro t-label flex items-center gap-3">
                <ClientRajola name={project.title} brand={project.accent} className="w-9" />
                {t("caseStudy")} · {project.year}
              </p>
              <h1 className="intro mt-7 font-display text-[clamp(2rem,14vw,6rem)] leading-[0.94] font-bold tracking-[-0.055em] text-hd md:text-[min(6.7vw,7.3rem)]">
                {project.title}
              </h1>
              <p className="intro t-lead mt-7 max-w-[36ch]">{project.description}</p>
            </div>
            <div className="col-span-12 md:col-span-6">
              {slug === "infinito-pizzeria" ? (
                <div className="relative grid aspect-[6/5] place-items-center overflow-hidden" style={{ backgroundColor: project.accent }}>
                  <svg aria-hidden="true" viewBox="0 0 600 500" className="absolute inset-0 w-full text-hd">
                    <path d="M300 250 C415 60 565 60 565 250 S415 440 300 250 S35 60 35 250 S185 440 300 250Z"
                      fill="none" stroke="currentColor" strokeWidth="26" />
                  </svg>
                  <Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height}
                    unoptimized priority className="relative h-auto w-[48%] max-w-[295px] drop-shadow-xl" />
                  <div aria-hidden="true" className="absolute inset-x-[5%] bottom-[5%] flex justify-between text-xs font-bold tracking-widest text-black uppercase">
                    <span>Palma Centre</span><span>Portixol</span>
                  </div>
                </div>
              ) : (
                <ProjectCover project={project} shape={slug === "soqueta" ? "arch" : "leaf"}
                  ratio="aspect-[6/5] md:aspect-square" sizes="(min-width: 768px) 46vw, 94vw"
                  priority reveal={false} lens={false} />
              )}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-7 pb-10 md:flex md:flex-wrap md:justify-between">
              <div className="col-span-2"><dt className='t-label text-muted'>{t("industry")}</dt><dd className='mt-1.5 font-display font-bold'>{project.industry}</dd></div>
              {project.facts.map(fact => (
                <div key={fact.label}>
                  <dt className="t-label text-muted">{t(fact.label)}</dt>
                  <dd className="mt-1.5 font-display font-bold">{fact.value}</dd>
                </div>
              ))}
              <div className='col-span-2'><dt className='t-label text-muted'>{t("scope")}</dt>
                <dd className='mt-2 flex flex-wrap gap-2'>{project.scope.map((s) => <span key={s} className='t-label border border-line px-2.5 py-1'>{s}</span>)}</dd>
              </div>
          </dl>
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
                {t("website")} <Arrow direction='up-right' className='btn-arrow size-4' />
              </a>
            )}
          </div>
        </aside>
        <div className='col-span-12 md:col-span-8 lg:col-span-7 lg:col-start-5'>
          {project.lang !== locale && <p className='t-label mb-8 border-l-4 border-accent pl-4'>{t("onlyEs")}</p>}
          <div className='prose prose-case' lang={project.lang} dangerouslySetInnerHTML={{ __html: project.body }} />
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-8">
            <Link href={`/contact?project=${slug}`} className="btn btn-solid">{t("similar")} <Arrow className="btn-arrow size-4" direction="up-right" /></Link>
          {related && (
            <Link href={`/services/${related.slug}`} className="studio-action">
              {related.name} <Arrow direction="up-right" />
            </Link>
          )}
          </div>
        </div>
      </section>

      {project.screens && (
        <div className={`theme-${project.theme} pt-12 md:pt-20`}>
          <ProjectScreens prefix={project.screens} title={project.title} labels={t.raw("screens")} />
        </div>
      )}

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
