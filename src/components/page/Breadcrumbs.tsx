import { Link } from "@/i18n/navigation";
import JsonLd from "../ui/JsonLd";
import { breadcrumbJsonLd, localePath } from "@/lib/seo";

type Crumb = { name: string; href: string };

/** Visible trail + BreadcrumbList structured data */
export default function Breadcrumbs({ items, locale }: { items: Crumb[]; locale: string }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(items.map((i) => ({ name: i.name, path: localePath(locale, i.href) })))} />
      <nav aria-label='Breadcrumb' className='t-label text-muted'>
        <ol className='flex flex-wrap items-center gap-2'>
          {items.map((item, i) => (
            <li key={item.href} className='flex items-center gap-2'>
              {i > 0 && <span aria-hidden='true'>/</span>}
              {i === items.length - 1 ? (
                <span aria-current='page' className='text-fg'>{item.name}</span>
              ) : (
                <Link href={item.href} className='link-u'>{item.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
