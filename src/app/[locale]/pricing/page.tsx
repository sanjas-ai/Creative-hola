import Support from "@/components/page/Support";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { absoluteUrl, buildMetadata, localePath } from "@/lib/seo";
import { SITE } from "@/data/site";
import Image from "next/image";
import { ADDONS, PLANS, VAT, VAT_NOTE, VAT_SHORT, VAT_WITH, eur } from "@/data/pricing";
import PageHero from "@/components/page/PageHero";
import Label from "@/components/ui/Label";
import SplitTarget from "@/components/ui/SplitTarget";
import Arrow from "@/components/ui/Arrow";
import JsonLd from "@/components/ui/JsonLd";
import CalButton from "@/components/ui/CalButton";
import Compare from "@/components/page/Compare";
import Cta from "@/components/home/Cta";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ locale: string }> };
type Q = { q: string; a: string };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });
  return buildMetadata({ locale, path: "/pricing", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function PricingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pricing");
  const lang = (["en", "de"].includes(locale) ? locale : "es") as "es" | "en" | "de";
  const faq = t.raw("faq") as Q[];
  const terms = t.raw("terms") as { title: string; text: string; pay?: string }[];
  const included = t.raw("included") as string[];
  const url = absoluteUrl(localePath(locale, "/pricing"));

  // Offers in structured data so search and AI engines can quote the real prices
  const schema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${url}#offers`,
    name: t("metaTitle"),
    url,
    provider: { "@id": `${SITE.url}/#organization` },
    itemListElement: [...PLANS, ...ADDONS].map((p) => ({
      "@type": "Offer",
      name: p.name[lang],
      description: p.desc[lang],
      priceCurrency: "EUR",
      price: p.price,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.price,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
        ...("per" in p && p.per === "month" ? { unitCode: "MON", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } : {}),
      },
      seller: { "@id": `${SITE.url}/#organization` },
      areaServed: "Mallorca",
    })),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={faqSchema} />
      <PageHero label={t("label")} title={t("pageTitle")} lead={t("pageLead")}>
        <p className='intro t-label mt-6 flex items-center gap-2 text-hd' style={{ "--d": "0.45s" } as React.CSSProperties}>
          <span aria-hidden='true' className='inline-block size-2 bg-accent' />{t("promise")}
        </p>
      </PageHero>

      {/* Price list: ruled rows like a menu, all three prices on one screen */}
      <section className='wrap pb-[var(--section)]' aria-label={t("label")} data-booking=''>
        <ol className='plans-row grid gap-5 md:grid-cols-3 md:items-center md:gap-0'>
          {PLANS.map((p) => {
            const parent = PLANS.find((x) => x.id === p.extends);
            const list = parent ? p.features.filter((f) => f.new) : p.features;
            return (
              <li key={p.id} className={cn("plan relative flex flex-col text-center", p.featured ? "plan-featured theme-ink order-first md:order-none" : "plan-side")}>
                {p.featured && (
                  <span className='plan-tab t-label'>
                    <svg aria-hidden='true' viewBox='0 0 16 16' className='size-3.5'><path fill='currentColor' d='M8 .8l2.2 4.6 5 .7-3.6 3.5.9 5L8 12.2 3.5 14.6l.9-5L.8 6.1l5-.7z' /></svg>
                    {t("popular")}
                  </span>
                )}
                <h2 className='t-label tracking-[0.14em] text-muted uppercase'>{p.name[lang]}</h2>
                <p className='mt-7 flex items-start justify-center gap-2 text-hd md:max-lg:flex-col md:max-lg:items-center'>
                  {p.from && <span className='t-label mt-1 text-muted'>{t("from")}</span>}
                  <span className='t-num font-display text-[clamp(3rem,5vw,4.25rem)] font-black leading-[0.9] tracking-[-0.04em]'>{eur(p.price, locale)}</span>
                </p>
                <p className='t-label mt-3 text-muted'>{VAT_SHORT[lang]} · {eur(Math.round(p.price * (1 + VAT)), locale)} {VAT_WITH[lang]}</p>
                <p className='mt-5 text-[0.95rem] font-semibold text-hd'>{p.spec[lang]}</p>
                <ul className='mt-7 space-y-3 border-t border-line pt-7 text-left'>
                  {parent && (
                    <li className='plan-check font-semibold text-hd'>{t("everythingIn", { plan: parent.name[lang] })}</li>
                  )}
                  {list.map((f) => <li key={f.es} className='plan-check'>{f[lang]}</li>)}
                </ul>
                <div className='mt-auto pt-9'>
                  <Link href={`/contact?plan=${p.id}`} data-umami-event='plan-click' data-umami-event-plan={p.id} className={cn("btn w-full justify-center", p.featured && "btn-solid")}>
                    {t("cta")} <Arrow className='btn-arrow size-4' />
                  </Link>
                  <p className='mt-4 text-[0.9rem] text-muted'>{p.use[lang]}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className='t-label mt-8 text-center text-muted'>{t("or")} <CalButton className='link-u text-hd'>{t("bookShort")}</CalButton></p>

        {/* Extras as two more lines of the same list */}
        <ul className='mt-14'>
          <li className='t-label pb-4 text-muted'>{t("addonsTitle")}</li>
          {ADDONS.map((a) => (
            <li key={a.id} className='grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-line py-5'>
              <h3 className='font-display text-xl font-bold text-hd'>{a.name[lang]}</h3>
              <p className='t-num text-right font-display text-xl font-bold text-hd'>
                {a.per === "month" ? "+ " : ""}{eur(a.price, locale)}<span className='t-label ml-1 text-muted'>{a.per === "month" ? t("perMonth") : t("oneOff")}</span>
              </p>
              <p className='col-span-2 max-w-[56ch] text-muted'>{a.desc[lang]}</p>
            </li>
          ))}
        </ul>
        <p className='t-label mt-8 text-muted'>{VAT_NOTE[lang]}</p>
      </section>

      <Support />
      {/* The person you deal with */}
      <section className='wrap pb-[var(--section)]' aria-labelledby='direct-title' data-booking=''>
        <div className='grid-12 items-center gap-y-8 border-y border-line py-10 md:py-14'>
          <div className='col-span-12 flex items-center gap-6 md:col-span-7'>
            <Image src={SITE.founder.image} alt={SITE.founder.name} width={112} height={112} className='size-20 shrink-0 rounded-full object-cover object-[50%_0%] md:size-28' />
            <div>
              <SplitTarget as='h2' id='direct-title' className='t-h3 text-hd' text={t("directTitle")} />
              <p className='mt-2 max-w-[46ch] text-muted'>{t("directText")}</p>
            </div>
          </div>
          <ul className='col-span-12 space-y-2 md:col-span-4 md:col-start-9'>
            {included.map((i) => (
              <li key={i} className='flex gap-3'><span aria-hidden='true' className='mt-[0.5em] inline-block size-2 shrink-0 bg-accent' />{i}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work and when you pay */}
      <section className='wrap pb-[var(--section)]' aria-labelledby='terms-title'>
        <div className='grid-12 gap-y-6'>
          <div className='col-span-12 md:col-span-3 md:pt-2'><Label>{t("termsLabel")}</Label></div>
          <SplitTarget as='h2' id='terms-title' className='t-h2 col-span-12 max-w-[18ch] text-hd md:col-span-9' data-split='' text={t("termsTitle")} />
        </div>
        <ol className='mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-5'>
          {terms.map((s, i) => (
            <li key={s.title} className={cn("flex flex-col gap-3 border-b border-line py-7 pr-6 lg:border-b-0", i > 0 && "lg:border-l lg:pl-6")}>
              <span className='t-label flex items-center gap-2 text-muted'>
                {String(i + 1).padStart(2, "0")}
                {s.pay && <span className='bg-accent px-1.5 py-0.5 font-semibold text-[var(--bg)]'>{s.pay}</span>}
              </span>
              <h3 className='font-display text-xl font-bold leading-tight text-hd'>{s.title}</h3>
              <p className='text-muted'>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className='wrap section-y' aria-labelledby='pricing-faq'>
        <div className='grid-12 gap-y-6'>
          <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("label")}</Label></div>
          <div className='col-span-12 md:col-span-9'>
            <h2 id='pricing-faq' className='t-h2 text-hd'>{t("faqTitle")}</h2>
            <div className='mt-10 border-b border-line'>
              {faq.map((f, i) => (
                <details key={f.q} name='pricing-faq' open={i === 0} className='faq group border-t border-line'>
                  <summary className='flex cursor-pointer list-none items-center justify-between gap-6 py-6'>
                    <h3 className='t-h3 text-hd'>{f.q}</h3>
                    <span aria-hidden='true' className='t-h3 shrink-0 transition-transform duration-300 group-open:rotate-45'>+</span>
                  </summary>
                  <p className='max-w-[62ch] pb-8 text-[1.0625rem] text-muted'>{f.a}</p>
                </details>
              ))}
            </div>
            <p className='t-label mt-8 text-muted'>{t("otherQ")} <Link href='/contact' className='link-u text-hd'>{t("writeUs")}</Link> {t("or")} <CalButton className='link-u text-hd'>{t("bookShort")}</CalButton></p>
          </div>
        </div>
      </section>
      <Compare />

      <Cta />
    </>
  );
}
