import type { Metadata } from "next";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { getPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import { PostList } from "@/components/blog/PostList";
import TileField from "@/components/tiles/TileField";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "journal" });
  return buildMetadata({ locale, path: "/blog", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("journal");
  const format = await getFormatter();
  const posts = await getPosts(locale);

  return (
    <>
      <PageHero label={t("label")} title={t("pageTitle")} lead={t("pageLead")} />
      <TileField seed={8} cols={24} colsMobile={12} />
      <section className='wrap pb-[var(--section)]' aria-label={t("pageTitle")}>
        {posts.length ? (
          <PostList
            headingLevel={2}
            posts={posts}
            minutesLabel={(n) => t("minutes", { n })}
            formatDate={(d) => format.dateTime(new Date(d), { year: "numeric", month: "short", day: "numeric" })}
          />
        ) : (
          <p className='t-lead text-muted'>{t("empty")}</p>
        )}
      </section>
    </>
  );
}
