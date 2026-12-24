import { Link } from "@/i18n/navigation";
import type { Post } from "@/lib/content";
import Arrow from "../ui/Arrow";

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
