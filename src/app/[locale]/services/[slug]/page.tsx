import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getService, getServices, getServiceSlugs, hasTranslation } from "@/lib/content";
import { absoluteUrl, buildMetadata, localePath } from "@/lib/seo";
import { SITE } from "@/data/site";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import Arrow from "@/components/ui/Arrow";
import IntroWords from "@/components/ui/IntroWords";
import Tile from "@/components/tiles/Tile";
import TileField from "@/components/tiles/TileField";
import Toc from "@/components/blog/Toc";
import Industries from "@/components/page/Industries";
import Cta from "@/components/home/Cta";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getServiceSlugs();
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = await getService(slug, locale);
  if (!service) return {};
  const translated = hasTranslation("services", slug, locale);
  return buildMetadata({
    locale,
    path: `/services/${slug}`,
    title: service.seoTitle,
    description: service.metaDescription,
    locales: routing.locales.filter((l) => hasTranslation("services", slug, l)),
    canonicalLocale: translated ? undefined : routing.defaultLocale,
    absoluteTitle: true,
  });
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const service = await getService(slug, locale);
  if (!service) notFound();
  const t = await getTranslations("servicePage");
  const nav = await getTranslations("nav");
  const url = absoluteUrl(localePath(locale, `/services/${slug}`));
  const services = getServices(locale);
  const all = services.filter(s => !s.project && !s.advisory);
  const project = services.find(s => s.slug === slug)?.project;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.metaDescription,
    url,
    inLanguage: service.lang,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: [
      { "@type": "City", name: "Palma de Mallorca" },
      { "@type": "AdministrativeArea", name: "Illes Balears" },
      { "@type": "Country", name: "Spain" },
    ],
    availableLanguage: ["es", "en", "de"],
    ...(service.tags.length ? { keywords: service.tags.join(", ") } : {}),
  };
  const faqSchema = service.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <>
      <article>
        <JsonLd data={schema} />
        {faqSchema && <JsonLd data={faqSchema} />}

        <header className={`theme-${service.theme}`}>
          <div className='wrap pb-14 pt-[calc(var(--header-h)+clamp(2.5rem,7vw,5.5rem))] md:pb-20'>
            <Breadcrumbs locale={locale} items={[{ name: nav("home"), href: "/" }, { name: nav("services"), href: "/services" }, { name: service.name, href: `/services/${slug}` }]} />
            <div className='mt-10 flex items-center gap-4'>
              <Tile motif={service.glyph} bg='var(--hd)' fg='var(--bg)' className='intro w-12 md:w-14' />
              <p className='intro t-label' style={{ "--d": "0.05s" } as React.CSSProperties}>{t("label")}</p>
            </div>
            <h1 className='t-h2 mt-8 max-w-[20ch] text-hd' lang={service.lang}><IntroWords text={service.title} delay={0.06} step={0.03} /></h1>
            <p className='intro t-lead mt-8 max-w-[52ch]' style={{ "--d": "0.3s" } as React.CSSProperties} lang={service.lang}>{service.description}</p>
            <div className='intro mt-10 flex flex-wrap gap-3' style={{ "--d": "0.4s" } as React.CSSProperties}>
              <Link href={`/contact?service=${slug}`} className='btn btn-solid'>{t("cta")} <Arrow className='btn-arrow size-4' /></Link>
              <Link href={project ? `/projects/${project}` : '/projects'} className='btn'>{project ? t("case") : t("work")}</Link>
            </div>
          </div>
          <TileField seed={service.glyph * 17 + 7} cols={24} colsMobile={12} intro='none' />
        </header>

        <div className='wrap grid-12 gap-y-10 pb-[var(--section)] pt-14 md:pt-20'>
          {service.toc.length > 2 && (
            <aside className='col-span-12 min-w-0 lg:col-span-3'>
              <div className='lg:sticky lg:top-24'><Toc items={service.toc} label={t("toc")} /></div>
            </aside>
          )}
          <div className='col-span-12 min-w-0 md:col-span-10 lg:col-span-7 lg:col-start-5'>
            {service.lang !== locale && <p className='t-label mb-10 border-l-4 border-accent pl-4'>{t("onlyEs")}</p>}
            <div className='prose prose-case prose-article' lang={service.lang} dangerouslySetInnerHTML={{ __html: service.body }} />
          </div>
        </div>
      </article>

      <Industries current={slug} />
      {/* Journey strip: the four services as one path, with this page marked */}
      <nav className='wrap border-t border-line pb-[var(--section)] pt-16' aria-label={t("journey")}>
        <p className='t-label flex items-center gap-2.5'><span aria-hidden='true' className='inline-block size-2.5 bg-accent' />{t("journey")}</p>
        <ol className='journey mt-8 grid gap-px bg-line md:grid-cols-4'>
          {all.map((s, i) => {
            const here = s.slug === slug;
            const body = (
              <>
                <span className='flex items-center justify-between gap-4'>
                  <Tile motif={s.glyph} bg={here ? "var(--bg)" : "var(--hd)"} fg={here ? "var(--hd)" : "var(--bg)"} className='w-10' />
                  <span className='t-num font-display text-sm font-bold'>{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className='t-h3 mt-8 block'>{s.name}</span>
                <span className='t-label mt-3 flex items-center gap-2'>
                  {here ? t("here") : <><Arrow className='size-3.5 transition-transform duration-500 group-hover:translate-x-1' /></>}
                </span>
              </>
            );
            return (
              <li key={s.slug} className='bg-[var(--bg)]'>
                {here ? (
                  <div aria-current='page' className='h-full bg-hd p-6 text-bg md:p-8'>{body}</div>
                ) : (
                  <Link href={`/services/${s.slug}`} className='group block h-full p-6 text-hd transition-colors hover:bg-[color-mix(in_srgb,var(--hd)_6%,transparent)] md:p-8'>{body}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <Cta />
    </>
  );
}
