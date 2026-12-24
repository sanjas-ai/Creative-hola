import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import Label from "@/components/ui/Label";
import LocalTime from "@/components/ui/LocalTime";
import SplitTarget from "@/components/ui/SplitTarget";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import Cta from "@/components/home/Cta";
import WarpEdge from "@/components/fx/WarpEdge";
import Log from "@/components/page/Log";
import Founder from "@/components/page/Founder";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "studio" });
  return buildMetadata({ locale, path: "/about", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("studio");
  const principles = t.raw("principles") as { t: string; d: string }[];

  return (
    <>
      <PageHero label={t("label")} title={t("title")} lead={t("lead")} />
      <Founder />

      <section className='warp-host theme-mar section-y' aria-labelledby='principles-title'>
        <WarpEdge seed={7.2} style='shore' />
        <div className='wrap'>
          <div className='grid-12 gap-y-6'>
            <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("principlesLabel")}</Label></div>
            <SplitTarget as='h2' id='principles-title' className='t-h2 col-span-12 text-hd md:col-span-9' data-split='' text={t("principlesTitle")} />
          </div>
          <ol className='mt-14 grid border-l border-t border-line md:mt-20 md:grid-cols-2' data-reveal='stagger'>
            {principles.map((p, i) => (
              <li key={p.t} className='flex min-h-[16rem] flex-col justify-between gap-8 border-b border-r border-line p-7 md:p-10'>
                <span className='t-num font-display text-xl font-bold text-hd'>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className='t-h3 text-hd'>{p.t}</h3>
                  <p className='mt-3 max-w-[36ch]'>{p.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className='warp-host theme-ink section-y' aria-labelledby='place-title'>
        <WarpEdge seed={8.4} style='stone' />
        <div className='wrap grid-12 gap-y-8'>
          <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("placeLabel")}</Label></div>
          <div className='col-span-12 md:col-span-9'>
            <SplitTarget as='h2' id='place-title' className='t-display text-hd' data-split='' text={t("placeTitle")} />
            <p className='t-lead mt-8 max-w-[40ch]' data-reveal=''>{t("placeText")}</p>
            <p className='t-label t-num mt-8 flex items-center gap-2 text-muted' data-reveal=''>
              <span aria-hidden='true' className='inline-block size-2 bg-terracota' />39.57° N, 2.65° E · <LocalTime />
            </p>
          </div>
        </div>
      </section>

      <Log locale={locale} edge />

      <Services />
      <Process />
      <Cta />
    </>
  );
}
