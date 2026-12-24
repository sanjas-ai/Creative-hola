import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Arrow from "../ui/Arrow";
import Label from "../ui/Label";
import SplitTarget from "@/components/ui/SplitTarget";
import Tile from "../tiles/Tile";

const GLYPHS = [11, 6, 8, 4]; // art direction: lens · development: truchet · SEO: ring · GEO/AEO: four sources
// One Mallorca colour per card: shutters, cala, sea, roof tile
const THEMES = ["persiana", "cala", "mar", "teula"] as const;

type Item = { name: string; desc: string; tags: string[]; slug: string };

export default async function Services(_: { index?: string }) {
  void _;
  const t = await getTranslations("services");
  const items = t.raw("items") as Item[];

  return (
    // Stacked cards: each service is a sticky card in its own colour; scrolling slides the next one over it.
    <section id='services' className='section-y scroll-mt-16' aria-labelledby='services-title'>
      <div className='wrap'>
        <div className='grid-12 gap-y-6'>
          <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("label")}</Label></div>
          <SplitTarget as='h2' id='services-title' className='t-h2 col-span-12 text-hd md:col-span-9' data-split='' text={t("title")} />
        </div>

        <ol className='svc-stack mt-14 md:mt-20'>
          {items.map((item, i) => (
            <li
              key={item.name}
              className={`svc-card theme-${THEMES[i % THEMES.length]}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className='grid-12 h-full gap-y-8 p-6 md:p-10 lg:p-14'>
                <div className='col-span-12 flex items-start justify-between gap-5 md:col-span-4 md:flex-col'>
                  <p className='t-num font-display text-[clamp(3.5rem,8vw,7.5rem)] font-black leading-[0.8] tracking-[-0.05em] text-hd'>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <Tile motif={GLYPHS[i % GLYPHS.length]} bg='var(--hd)' fg='var(--bg)' className='w-14 md:w-20' />
                </div>
                <div className='col-span-12 flex flex-col md:col-span-8'>
                  <h3 className='t-h2 max-w-[14ch] text-hd'>
                    <Link href={`/services/${item.slug}`} className='link-u'>{item.name}</Link>
                  </h3>
                  <p className='mt-6 max-w-[46ch] text-[1.0625rem]'>{item.desc}</p>
                  <ul className='mt-6 flex flex-wrap gap-2' aria-label={item.name}>
                    {item.tags.map((tag) => (
                      <li key={tag} className='t-label border border-line px-2.5 py-1'>{tag}</li>
                    ))}
                  </ul>
                  <Link href={`/services/${item.slug}`} className='btn btn-solid mt-8 self-start md:mt-auto' aria-label={`${t("more")}: ${item.name}`}>
                    {t("more")} <Arrow className='btn-arrow size-4' />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
