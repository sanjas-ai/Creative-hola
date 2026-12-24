import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LOG, type LogTag } from "@/data/log";
import Label from "../ui/Label";
import Arrow from "../ui/Arrow";
import SplitTarget from "@/components/ui/SplitTarget";
import WarpEdge from "@/components/fx/WarpEdge";

const TAG_COLOR: Record<LogTag, string> = {
  milestone: "var(--color-terracota, #f0703f)",
  service: "var(--color-cala, #3fd0c9)",
  content: "var(--color-persiana, #1f4a33)",
  project: "var(--color-mar, #062a4d)",
};

const fmt = (date: string, locale: string) =>
  /^\d{4}$/.test(date)
    ? date
    : new Intl.DateTimeFormat(({ es: "es-ES", en: "en-GB", de: "de-DE" } as Record<string, string>)[locale] ?? "es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

/** Bitácora: dated, tagged list of what the studio has shipped. */
export default async function Log({ locale, limit, more = false, edge = false }: { locale: string; limit?: number; more?: boolean; edge?: boolean }) {
  const t = await getTranslations("log");
  const entries = limit ? LOG.slice(0, limit) : LOG;
  const lang = (["en", "de"].includes(locale) ? locale : "es") as "es" | "en" | "de";

  return (
    <section id='bitacora' className='warp-host section-y wrap scroll-mt-16' aria-labelledby='log-title'>
      {edge && <WarpEdge seed={9.1} style='shore' />}
      <div className='grid-12 gap-y-6'>
        <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("label")}</Label></div>
        <div className='col-span-12 md:col-span-9'>
          <SplitTarget as='h2' id='log-title' className='t-h2 text-hd' data-split='' text={t("title")} />
          <p className='mt-5 text-muted'>
            {t("last")} <time dateTime={LOG[0].date} className='font-semibold text-hd'>{fmt(LOG[0].date, locale)}</time>
          </p>
        </div>
      </div>

      <ol className='mt-12 border-b border-line md:mt-16'>
        {entries.map((e) => {
          const inner = (
            <>
              <span className='t-label t-num col-span-5 text-muted md:col-span-2'>
                <time dateTime={e.date}>{fmt(e.date, locale)}</time>
              </span>
              <span className='t-label col-span-7 flex items-center gap-2 md:col-span-2'>
                <span aria-hidden='true' className='inline-block size-2.5 shrink-0' style={{ background: TAG_COLOR[e.tag] }} />
                {t(`tags.${e.tag}`)}
              </span>
              <span className='col-span-12 font-display text-[1.25rem] font-bold leading-snug text-hd md:col-span-7 md:text-[1.5rem]'>{e[lang]}</span>
              {e.href && <Arrow className='col-span-1 hidden size-4 justify-self-end transition-transform duration-500 group-hover:translate-x-1 md:block' />}
            </>
          );
          return (
            <li key={`${e.date}-${e.es}`} className='border-t border-line' data-reveal=''>
              {e.href ? (
                <Link href={e.href} className='group grid-12 items-center gap-y-2 py-6'>{inner}</Link>
              ) : (
                <div className='grid-12 items-center gap-y-2 py-6'>{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
      {more && LOG.length > (limit ?? 0) && (
        <Link href='/about#bitacora' className='link-u t-label mt-8 inline-block font-semibold'>{t("all")}</Link>
      )}
    </section>
  );
}
