import CopyEmail from "@/components/ui/CopyEmail";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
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
  const f = await getTranslations("founder");

  return (
    <>
      <PageHero label={t("label")} title={t("title")} lead={t("lead")} />
      <section data-booking='' className='wrap grid-12 gap-y-16 pb-[var(--section)]' aria-label={t("label")}>
        <aside className='intro col-span-12 space-y-10 md:col-span-4' style={{ "--d": "0.45s" } as React.CSSProperties}>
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
        <div className='intro col-span-12 md:col-span-7 md:col-start-6' style={{ "--d": "0.55s" } as React.CSSProperties}>
          <ul className='mb-12 flex flex-wrap gap-2' aria-label={t("label")}>
            {(t.raw("promises") as string[]).map((p) => (
              <li key={p} className='t-label flex items-center gap-2 border border-line px-3 py-2'>
                <span aria-hidden='true' className='inline-block size-2 bg-accent' />{p}
              </li>
            ))}
          </ul>
          <ContactForm />
        </div>
      </section>
      <CartaMallorca label={t("mapLabel")} title={t("mapTitle")} lead={t("mapLead")} pin={t("mapPin")} open={t("mapOpen")} mapsUrl={SITE.mapsUrl} credit={t("mapCredit")} />
    </>
  );
}
