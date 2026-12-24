import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPosts, getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import SelectedWork from "@/components/home/SelectedWork";
import Services from "@/components/home/Services";
import Visibility from "@/components/home/Visibility";
import Process from "@/components/home/Process";
import Testimonial from "@/components/home/Testimonial";
import Faq from "@/components/home/Faq";
import Log from "@/components/page/Log";
import Journal from "@/components/home/Journal";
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
  const [projects, posts] = await Promise.all([getProjects(locale), getPosts(locale)]);

  return (
    <>
      <Hero />
      <Manifesto />
      <SelectedWork projects={projects} />
      <Services />
      <Visibility />
      <Process />
      <Testimonial />
      <Log locale={locale} limit={4} more />
      <Faq />
      <Journal posts={posts.slice(0, 3)} />
      <Cta />
    </>
  );
}
