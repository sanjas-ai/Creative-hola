import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeroGreeting from "./HeroGreeting";
import Arrow from "../ui/Arrow";
import TileField from "../tiles/TileField";
import HeroTiles3D from "../webgl/HeroTiles3D";
import GrowTile from "../fx/GrowTile";

export default async function Hero() {
  const t = await getTranslations("hero");
  const greetings = t.raw("greetings") as string[];
  const words = t("line1").split(" ");
  const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

  return (
    <section className='flex min-h-[100svh] flex-col pt-[var(--header-h)]'>
      <div className='wrap flex flex-1 flex-col justify-between gap-10 pb-6 pt-8 md:pt-12'>
        <h1 className='intro t-label max-w-[44ch] text-muted' style={d(0)}>{t("h1")}</h1>

        <p className='t-giant text-[clamp(3.25rem,10.2vw,12rem)]'>
          <span className='sr-only'>{`${t("line1")} ${greetings[0]}.`}</span>
          <span aria-hidden='true' className='block'>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className='mask-word'>
                  <span className='intro-word' style={d(0.06 + i * 0.07)}>{w}</span>
                </span>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
          <span aria-hidden='true' className='mask-word mt-[0.06em] block'>
            <span className='intro-word' style={d(0.12 + words.length * 0.07)}>
              <HeroGreeting words={greetings} />
              <GrowTile />
            </span>
          </span>
        </p>

        <div className='grid-12 items-end gap-y-8 border-t border-line pt-6'>
          <p className='intro t-lead col-span-12 max-w-[36ch] md:col-span-6 lg:col-span-5' style={d(0.45)}>{t("lead")}</p>
          <div className='intro col-span-12 flex flex-wrap gap-3 md:col-span-6 md:justify-end lg:col-span-7' style={d(0.55)}>
            <Link href='/contact' className='btn btn-solid'>
              {t("ctaPrimary")} <Arrow className='btn-arrow size-4' />
            </Link>
            <Link href='/projects' className='btn'>{t("ctaSecondary")}</Link>
          </div>
        </div>
      </div>
      {/* Rajoles wall — every Mallorca pair; hover turns a tile */}
      <HeroTiles3D seed={7} cols={16} rows={2}>
        <TileField seed={7} cols={16} colsMobile={8} rows={2} palette='all' intro='css' />
      </HeroTiles3D>
    </section>
  );
}
