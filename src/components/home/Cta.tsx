import CopyEmail from "@/components/ui/CopyEmail";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/data/site";
import Arrow from "../ui/Arrow";
import SplitTarget from "@/components/ui/SplitTarget";
import TileField from "../tiles/TileField";
import Image from "next/image";
import CalButton from "../ui/CalButton";

export default async function Cta() {
  const t = await getTranslations("cta");
  const f = await getTranslations("founder");
  return (
    <section data-booking='' className='theme-cala' aria-labelledby='cta-title'>
      <TileField seed={42} cols={24} colsMobile={12} />
      <div className='wrap section-y'>
        <p className='t-label font-semibold'>{t("label")}</p>
        <SplitTarget as='h2' id='cta-title' className='t-giant mt-5' data-split='' text={t("title")} />
        <div className='mt-10 flex flex-col gap-8 border-t border-line pt-6 md:flex-row md:items-end md:justify-between'>
          <div data-reveal=''>
            <p className='t-lead max-w-[32ch]'>{t("lead")}</p>
            <p className='t-label mt-3'>
              {t("or")} <CopyEmail className='font-semibold' />
            </p>
          </div>
          <div className='flex flex-col items-start gap-4 md:items-end' data-reveal=''>
            <div className='flex flex-wrap gap-3'>
              <CalButton className='btn btn-solid'>
                <Image src={SITE.founder.image} alt='' width={28} height={28} className='-my-1 size-7 rounded-full object-cover' />
                {f("book")} <Arrow className='btn-arrow size-4' />
              </CalButton>
              <Link href='/contact' className='btn'>{t("button")}</Link>
            </div>
            <p className='t-label'>{SITE.founder.name} · {f("role")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
