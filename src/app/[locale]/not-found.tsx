import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Arrow from "@/components/ui/Arrow";
import TileField from "@/components/tiles/TileField";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className='theme-teula'>
      <div className='wrap flex min-h-[90svh] flex-col justify-end pb-[10vh] pt-[calc(var(--header-h)+4rem)]'>
        <p className='t-giant text-hd'>404</p>
        <h1 className='t-h2 mt-8 max-w-[14ch] text-hd'>{t("title")}</h1>
        <p className='t-lead mt-6 max-w-xl'>{t("lead")}</p>
        <Link href='/' className='btn btn-solid mt-10 self-start'>
          {t("back")} <Arrow className='btn-arrow size-4' />
        </Link>
      </div>
      <TileField seed={404} cols={16} colsMobile={8} rows={2} intro='css' />
    </section>
  );
}
