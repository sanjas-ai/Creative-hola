import { getProjects, getServices } from "@/lib/content";
import { PLANS } from "@/data/pricing";
import CopyEmail from "@/components/ui/CopyEmail";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/data/site";
import PageHero from "@/components/page/PageHero";
import ContactForm from "@/components/page/ContactForm";
import CalButton from "@/components/ui/CalButton";
import Image from "next/image";
import Arrow from "@/components/ui/Arrow";
import LocalTime from "@/components/ui/LocalTime";
import CartaMallorca from "@/components/contact/CartaMallorca";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return buildMetadata({ locale, path: "/contact", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const lang = locale === "de" || locale === "en" ? locale : "es";
  const choices = [
    ...PLANS.map(p => ({ key: "plan", id: p.id, name: p.name[lang], type: 0 })),
    ...getProjects(locale).map(p => ({ key: "project", id: p.slug, name: p.title, type: 0 })),
    ...getServices(locale).map(s => ({
      key: "service", id: s.slug, name: s.name,
      type: s.slug === "seo-mallorca" ? 2 : s.slug === "geo-aeo-mallorca" ? 3 : s.slug === "automatizacion" ? 4 : s.advisory ? 1 : 0,
    })),
  ];
  const { contact } = await getMessages();
  const f = await getTranslations("founder");

  return (
    <>
      <PageHero label={t("label")} title={t("title")} lead={t("lead")} />
      <section data-booking='' className='wrap grid-12 gap-y-16 pb-[var(--section)]' aria-label={t("label")}>
        <div className='intro col-span-12 md:col-span-7 md:col-start-6 md:row-start-1' style={{ "--d": "0.2s" } as React.CSSProperties}>
          <ul className='mb-7 flex flex-wrap gap-2' aria-label={t("label")}>
            {(t.raw("promises") as string[]).map((p) => (
              <li key={p} className='t-label flex items-center gap-2 border border-line px-3 py-2'>
                <span aria-hidden='true' className='inline-block size-2 bg-accent' />{p}
              </li>
            ))}
          </ul>
          <NextIntlClientProvider messages={{ contact }}>
            <ContactForm choices={choices} />
          </NextIntlClientProvider>
        </div>
        <aside className='intro col-span-12 space-y-10 md:col-span-4 md:col-start-1 md:row-start-1' style={{ "--d": "0.45s" } as React.CSSProperties}>
          <div>
            <p className='t-label text-muted'>{t("email")}</p>
            <CopyEmail className='mt-3 font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-bold leading-tight tracking-tight' />
          </div>
          <div>
            <p className='t-label text-muted'>{f("bookShort")}</p>
            <div className='mt-4 flex items-center gap-4'>
              <Image src={SITE.founder.image} alt={SITE.founder.name} width={56} height={56} className='size-14 rounded-full object-cover' />
              <div>
                <p className='font-display text-lg font-bold leading-tight'>{SITE.founder.name}</p>
                <p className='t-label text-muted'>{f("role")}</p>
              </div>
            </div>
            <CalButton className='btn btn-solid mt-5'>{f("book")} <Arrow className='btn-arrow size-4' /></CalButton>
          </div>
          <div>
            <p className='t-label text-muted'>{t("location")}</p>
            <a href={SITE.mapsUrl} target='_blank' rel='noopener noreferrer' className='link-u mt-3 inline-block text-lg'>{SITE.city}, {SITE.region}</a>
            <p className='t-label mt-3'><LocalTime /></p>
          </div>
        </aside>
      </section>
      <CartaMallorca label={t("mapLabel")} title={t("mapTitle")} lead={t("mapLead")} pin={t("mapPin")} open={t("mapOpen")} mapsUrl={SITE.mapsUrl} credit={t("mapCredit")} />
    </>
  );
}
