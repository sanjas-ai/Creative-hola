import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LOGO } from "@/data/logo";
import Arrow from "../ui/Arrow";
import TileField from "../tiles/TileField";
import HeroTiles3D from "../webgl/HeroTiles3D";

export default async function Hero() {
  const t = await getTranslations("hero");

  return (
    <section className='flex flex-col pt-[var(--header-h)] md:min-h-[82svh]'>
      <div className="wrap flex flex-1 flex-col justify-center gap-[clamp(2rem,5vw,5.5rem)] pt-7 pb-10 md:pt-10 md:pb-14">
        <div>
          <div aria-hidden="true" className="flex items-center justify-between">
            <svg viewBox={LOGO.viewBox} className="w-[88%] text-hd">
              <path fill="currentColor" d={LOGO.d} />
            </svg>
            <svg viewBox="-50 -50 100 100" className="w-[10%] text-terracota motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-expo)] motion-safe:hover:rotate-90">
              {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
                <path key={angle} transform={`rotate(${angle})`} fill="currentColor" d="M0 -7C-4 -14 -16 -25 -13 -37Q-11 -50 0 -50Q11 -50 13 -37C16 -25 4 -14 0 -7Z" />
              ))}
            </svg>
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-3 text-[0.8125rem] font-medium tracking-tight md:mt-6 md:text-sm">
            <p>{t("studio")}</p>
            <p className="shrink-0">Palma<span className="hidden xs:inline"> de Mallorca</span> <span aria-hidden="true" className="mx-1 text-muted">/</span> ES</p>
          </div>
        </div>
        <div className="grid-12 items-start gap-y-6">
          <h1 className="col-span-12 font-display text-[clamp(1.875rem,9.5vw,4rem)] leading-[0.99] font-semibold tracking-[-0.055em] text-hd md:col-span-7 md:text-[min(5.15vw,5.7rem)]">
            <span className="sr-only">Turmeda. </span>{t("h1")}<span aria-hidden="true" className="dot">.</span>
          </h1>
          <div className="col-span-12 md:col-span-5 md:pt-1">
            <p className="max-w-[40ch] text-[clamp(1rem,1.45vw,1.375rem)] leading-[1.4] tracking-[-0.02em]">{t("lead")}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-7">
              <Link href="/contact" className="btn btn-solid">{t("ctaPrimary")} <Arrow direction="up-right" className="btn-arrow size-4" /></Link>
              <a href="#work" className="link-u inline-flex min-h-11 items-center gap-2 text-sm font-medium">{t("ctaSecondary")} <Arrow direction="down" className="size-4" /></a>
            </div>
          </div>
        </div>
      </div>
      <HeroTiles3D seed={7} cols={16} rows={2}>
        <TileField seed={7} cols={16} colsMobile={8} rows={2} palette='all' intro='css' />
      </HeroTiles3D>
    </section>
  );
}
