import { LOGO } from "@/data/logo";
import CopyEmail from "@/components/ui/CopyEmail";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/data/site";
import { getServices } from "@/lib/content";
import Arrow from "../ui/Arrow";
import TileField from "../tiles/TileField";
import WarpEdge from "@/components/fx/WarpEdge";

export default async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const legal = await getTranslations("legal");
  const year = new Date().getFullYear();
  const services = await getServices(locale);
  const links = [
    { href: "/projects", label: nav("work") },
    { href: "/about", label: nav("studio") },
    { href: "/blog", label: nav("journal") },
    { href: "/contact", label: nav("contact") },
  ] as const;

  return (
    <footer className='warp-host theme-ink overflow-x-clip'>
      <WarpEdge seed={6.6} style='shore' />
      <TileField seed={99} cols={24} colsMobile={12} />
      <div className='wrap pt-16 md:pt-24'>
        <div className='grid-12 gap-y-12'>
          <p className='t-h3 col-span-12 max-w-[20ch] text-hd md:col-span-3'>{t("tagline")}</p>

          <nav aria-label={nav("services")} className='col-span-6 md:col-span-2 md:col-start-4'>
            <p className='t-label mb-4 text-muted'>{nav("services")}</p>
            <ul className='space-y-1.5'>
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className='link-u'>{s.name}</Link></li>
              ))}
              <li><Link href='/pricing' className='link-u'>{nav("pricing")}</Link></li>
            </ul>
          </nav>

          <nav aria-label={t("navigation")} className='col-span-6 md:col-span-2'>
            <p className='t-label mb-4 text-muted'>{t("navigation")}</p>
            <ul className='space-y-1.5'>
              {links.map((l) => (
                <li key={l.href}><Link href={l.href} className='link-u'>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className='col-span-12 sm:col-span-6 md:col-span-3'>
            <p className='t-label mb-4 text-muted'>{t("contact")}</p>
            <ul className='space-y-1.5'>
              <li><CopyEmail /></li>
              <li><a href={SITE.mapsUrl} target='_blank' rel='noopener noreferrer' className='link-u'>{SITE.city}</a></li>
              {SITE.social.map((s) => (
                <li key={s.href}><a href={s.href} target='_blank' rel='noopener noreferrer me' className='link-u'>{s.name}</a></li>
              ))}
            </ul>
          </div>

          <div className='col-span-12 md:col-span-2'>
            <p className='t-label mb-4 text-muted'>{t("legal")}</p>
            <ul className='space-y-1.5'>
              <li><Link href='/privacy-policy' prefetch={false} className='link-u'>{legal("privacyTitle")}</Link></li>
              <li><Link href='/terms-and-conditions' prefetch={false} className='link-u'>{legal("termsTitle")}</Link></li>
            </ul>
          </div>
        </div>

        <div className='t-label mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-muted'>
          <p>© {year} {SITE.name}. {t("rights")}</p>
          <a href='#top' className='link-u flex items-center gap-2 text-fg'>
            {t("top")} <Arrow direction='up' className='size-3' />
          </a>
        </div>
      </div>

      {/* Solid full-width wordmark (decorative; the brand name is in the header link) */}
      <svg aria-hidden='true' focusable='false' viewBox={LOGO.viewBox} className='block w-full px-[var(--gutter)] pb-[var(--gutter)] text-hd'>
        <path fill='currentColor' d={LOGO.d} />
      </svg>
    </footer>
  );
}
