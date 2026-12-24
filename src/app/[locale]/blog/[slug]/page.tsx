import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getPost, getPosts, getPostSlugs, hasTranslation } from "@/lib/content";
import { absoluteUrl, buildMetadata, localePath } from "@/lib/seo";
import { SITE } from "@/data/site";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import Arrow from "@/components/ui/Arrow";
import IntroWords from "@/components/ui/IntroWords";
import Tile from "@/components/tiles/Tile";
import TileField from "@/components/tiles/TileField";
import ReadingProgress from "@/components/blog/ReadingProgress";
import Toc from "@/components/blog/Toc";
import { PostList } from "@/components/blog/PostList";
import Cta from "@/components/home/Cta";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getPostSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug, locale);
  if (!post) return {};
  const translated = hasTranslation("blogs", slug, locale);
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.seoTitle,
    description: post.metaDescription,
    type: "article",
    publishedTime: post.date || undefined,
    locales: routing.locales.filter((l) => hasTranslation("blogs", slug, l)),
    canonicalLocale: translated ? undefined : routing.defaultLocale,
    absoluteTitle: true,
  });
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = await getPost(slug, locale);
  if (!post) notFound();
  const t = await getTranslations("journal");
  const nav = await getTranslations("nav");
  const format = await getFormatter();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date || undefined,
    dateModified: post.updated || undefined,
    inLanguage: post.lang,
    mainEntityOfPage: absoluteUrl(localePath(post.lang === locale ? locale : routing.defaultLocale, `/blog/${slug}`)),
    author: { "@id": `${SITE.url}/#founder` },
    publisher: { "@id": `${SITE.url}/#organization` },
    ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
    // Anchored sections let answer engines cite the exact part of the article
    hasPart: post.toc.filter((i) => i.level === 2).map((i) => ({
      "@type": "WebPageElement",
      name: i.text,
      url: `${absoluteUrl(localePath(locale, `/blog/${slug}`))}#${i.id}`,
    })),
  };
  const faqSchema = post.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;
  const related = (await getPosts(locale)).filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <ReadingProgress targetId='article-body' />
      <article>
        <JsonLd data={schema} />
        {faqSchema && <JsonLd data={faqSchema} />}

        <header className='theme-mar'>
          <div className='wrap pb-14 pt-[calc(var(--header-h)+clamp(2.5rem,7vw,5.5rem))] md:pb-20'>
            <Breadcrumbs locale={locale} items={[{ name: nav("home"), href: "/" }, { name: t("pageTitle"), href: "/blog" }, { name: post.title, href: `/blog/${slug}` }]} />
            <div className='mt-10 flex flex-wrap items-center gap-x-6 gap-y-3'>
              <Tile motif={6} bg='var(--hd)' fg='var(--bg)' className='intro w-12' />
              <p className='intro t-label t-num flex flex-wrap gap-x-5 gap-y-1' style={{ "--d": "0.05s" } as React.CSSProperties}>
                <span>{t("label")}</span>
                {post.updated && post.updated !== post.date ? (
                  <span>{t("updatedOn")} <time dateTime={post.updated}>{format.dateTime(new Date(post.updated), { year: "numeric", month: "long", day: "numeric" })}</time></span>
                ) : post.date ? (
                  <time dateTime={post.date}>{format.dateTime(new Date(post.date), { year: "numeric", month: "long", day: "numeric" })}</time>
                ) : null}
                <span>{t("minutes", { n: post.minutes })}</span>
              </p>
            </div>
            <h1 className='t-h2 mt-8 max-w-[22ch] text-hd' lang={post.lang}><IntroWords text={post.title} delay={0.06} step={0.025} /></h1>
            <p className='intro t-lead mt-8 max-w-[52ch]' style={{ "--d": "0.3s" } as React.CSSProperties} lang={post.lang}>{post.description}</p>
            {post.tags.length > 0 && (
              <ul className='intro mt-8 flex flex-wrap gap-2' aria-label={t("tags")} style={{ "--d": "0.4s" } as React.CSSProperties}>
                {post.tags.map((tag) => <li key={tag} className='t-label border border-line px-2.5 py-1'>{tag}</li>)}
              </ul>
            )}
          </div>
          <TileField seed={post.slug.length * 13 + 3} cols={24} colsMobile={12} palette='all' intro='none' />
        </header>

        <div id='article-body' className='wrap grid-12 gap-y-10 pb-[var(--section)] pt-14 md:pt-20'>
          {post.toc.length > 2 && (
            <aside className='col-span-12 min-w-0 lg:col-span-3'>
              <div className='lg:sticky lg:top-24'><Toc items={post.toc} label={t("toc")} /></div>
            </aside>
          )}
          <div className='col-span-12 min-w-0 md:col-span-10 lg:col-span-7 lg:col-start-5'>
            {post.lang !== locale && <p className='t-label mb-10 border-l-4 border-accent pl-4'>{t("onlyEs")}</p>}
            <div className='prose prose-case prose-article' lang={post.lang} dangerouslySetInnerHTML={{ __html: post.body }} />
            <div className='mt-16 flex items-center gap-4 border-t border-line pt-8'>
              <Tile motif={4} bg='var(--color-ink)' fg='var(--color-mares)' className='w-12 shrink-0' />
              <p className='t-label min-w-0 flex-1'><span className='text-muted'>{t("by")}</span><br /><span className='font-display text-base font-bold'>{t("studio")}</span></p>
            </div>
            <Link href='/blog' className='btn mt-10'>
              <Arrow direction='left' className='size-4' /> {t("back")}
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className='wrap border-t border-line pb-[var(--section)] pt-16' aria-label={t("related")}>
          <p className='t-label flex items-center gap-2.5'><span aria-hidden='true' className='inline-block size-2.5 bg-accent' />{t("related")}</p>
          <PostList posts={related} minutesLabel={(n) => t("minutes", { n })} formatDate={(d) => format.dateTime(new Date(d), { year: "numeric", month: "short", day: "numeric" })} />
        </section>
      )}
      <Cta />
    </>
  );
}
