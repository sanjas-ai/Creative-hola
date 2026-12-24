import Offers from "@/components/home/Offers";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import SelectedWork from "@/components/home/SelectedWork";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import Testimonial from "@/components/home/Testimonial";
import Faq from "@/components/home/Faq";
import Cta from "@/components/home/Cta";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({ locale, path: "/", title: t("title"), description: t("description"), absoluteTitle: true });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projects = getProjects(locale);

  return (
    <>
      <Hero />
      <SelectedWork projects={projects} />
      <Manifesto />
      <Services />
      <Process />
      <Testimonial />
      <Offers />
      <Faq />
      <Cta />
    </>
  );
}
