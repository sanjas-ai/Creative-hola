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
  const services = getServices(locale);
  const industry = await getTranslations("servicePage");
  const links = [
    { href: "/services", label: nav("services") },
    { href: "/pricing", label: nav("pricing") },
    { href: "/projects", label: nav("work") },
    { href: "/about", label: nav("studio") },
    { href: "/blog", label: nav("journal") },
    { href: "/contact", label: nav("contact") },
  ] as const;

  const sections = [
    { title: t("navigation"), links },
    ...[
      { title: nav("services"), items: services.filter(s => !s.advisory && !s.project) },
      { title: t("support"), items: services.filter(s => s.advisory) },
      { title: industry("industries"), items: services.filter(s => s.project) },
    ].map(({ title, items }) => ({
      title, links: items.map(s => ({ href: `/services/${s.slug}`, label: s.name })),
    })),
  ];

  return (
    <footer className='warp-host theme-ink overflow-x-clip'>
      <WarpEdge seed={6.6} style='shore' />
      <TileField seed={99} cols={24} colsMobile={12} />
      <div className="wrap pt-12 md:pt-20">
        <div className="grid-12 items-end gap-y-7 pb-10 md:pb-16">
          <p className="col-span-12 max-w-[25ch] text-2xl leading-tight tracking-tight md:col-span-5 lg:text-3xl">{t("tagline")}</p>
          <div className="col-span-12 md:col-span-7 md:justify-self-end">
            <p className="t-label mb-3 text-muted">{t("contact")}</p>
            <CopyEmail className="text-[clamp(1.15rem,6.6vw,3rem)] leading-tight font-medium tracking-[-0.045em] md:text-[3.55vw] xl:text-5xl" />
          </div>
        </div>
        <div className="footer-links grid grid-cols-2 gap-x-6 gap-y-9 border-y border-line py-9 md:grid-cols-4 md:py-12">
          {sections.map(section => (
            <nav key={section.title} aria-label={section.title} className="min-w-0">
              <p className="t-label mb-3 text-muted">{section.title}</p>
              <ul>
                {section.links.map(item => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={false} className="link-u text-sm [overflow-wrap:anywhere] lg:text-base">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="t-label flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6">
          <div className="flex flex-wrap gap-5">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u">{SITE.city} ↗</a>
            {SITE.social.map(s => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer me" className="link-u">{s.name} ↗</a>
            ))}
          </div>
          <nav aria-label={t("legal")} className="flex flex-wrap gap-x-5 gap-y-3 text-muted">
            <Link href="/privacy-policy" prefetch={false} className="link-u">{legal("privacyTitle")}</Link>
            <Link href="/terms-and-conditions" prefetch={false} className="link-u">{legal("termsTitle")}</Link>
          </nav>
          <a href="#top" className="link-u flex items-center gap-2">{t("top")} <Arrow direction="up" className="size-3" /></a>
        </div>
        <svg aria-hidden="true" focusable="false" viewBox={LOGO.viewBox} className="mt-4 w-full text-hd">
          <path fill="currentColor" d={LOGO.d} />
        </svg>
        <div className="t-label flex flex-wrap justify-between gap-3 pt-5 pb-10 text-muted">
          <p>© {year} {SITE.name}. {t("rights")}</p>
          <p>{t("made")}</p>
        </div>
      </div>
    </footer>
  );
}
