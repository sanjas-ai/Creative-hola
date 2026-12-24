import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import { terms } from "@/data/legal";
import LegalPage from "@/components/page/LegalPage";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return buildMetadata({ locale, path: "/terms-and-conditions", title: t("termsTitle"), description: t("termsDesc") });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");
  return <LegalPage title={t("termsTitle")} sections={terms[(locale as keyof typeof terms) in terms ? (locale as keyof typeof terms) : "es"]} />;
}
