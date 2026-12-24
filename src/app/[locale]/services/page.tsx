import Support from "@/components/page/Support";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import Industries from "@/components/page/Industries";
import Compare from "@/components/page/Compare";
import Cta from "@/components/home/Cta";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicesPage" });
  return buildMetadata({ locale, path: "/services", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("servicesPage");
  return (
    <>
      <PageHero label={t("label")} title={t("pageTitle")} lead={t("pageLead")} />
      <Services />
      <Support />
      <Industries />
      <Compare />
      <Process />
      <Cta />
    </>
  );
}
