import { getFormatter, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Post } from "@/lib/content";
import Label from "../ui/Label";
import Arrow from "../ui/Arrow";
import SplitTarget from "@/components/ui/SplitTarget";

export default async function Journal({ posts }: { posts: Post[] }) {
  const t = await getTranslations("journal");
  const format = await getFormatter();
  if (!posts.length) return null;

  return (
    <section className='section-y wrap border-t border-line' aria-labelledby='journal-title'>
      <div className='grid-12 items-start gap-y-6'>
        <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("label")}</Label></div>
        <SplitTarget as='h2' id='journal-title' className='t-h2 col-span-12 md:col-span-6' data-split='' text={t("title")} />
        <div className='col-span-12 md:col-span-3 md:self-end md:justify-self-end'>
          <Link href='/blog' className='link-u t-label font-semibold'>{t("all")}</Link>
        </div>
      </div>
      <PostList
        posts={posts}
        minutesLabel={(n) => t("minutes", { n })}
        formatDate={(d) => format.dateTime(new Date(d), { year: "numeric", month: "short", day: "numeric" })}
      />
    </section>
  );
}

export function PostList({
  posts,
  minutesLabel,
  formatDate,
  headingLevel = 3,
}: {
  posts: Post[];
  minutesLabel: (n: number) => string;
  formatDate: (date: string) => string;
  /** h2 on the blog index (directly under the page h1), h3 inside sections */
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className='mt-12 border-b border-line md:mt-16'>
      {posts.map((post) => (
        <li key={post.slug} className='border-t border-line' data-reveal=''>
          <Link href={`/blog/${post.slug}`} className='group grid-12 items-baseline gap-y-2 py-7 md:py-9'>
            <time dateTime={post.updated || post.date} className='t-label t-num col-span-12 text-muted md:col-span-3'>{post.updated || post.date ? formatDate(post.updated || post.date) : ""}</time>
            <H className='t-h3 col-span-11 md:col-span-7'>
              <span className='link-u'>{post.title}</span>
            </H>
            <span className='col-span-1 flex items-center justify-end gap-3 md:col-span-2'>
              <span className='t-label hidden text-muted md:inline'>{minutesLabel(post.minutes)}</span>
              <Arrow className='size-5 shrink-0 transition-transform duration-500 group-hover:translate-x-1' />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
