import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SITE } from "@/data/site";
import Label from "../ui/Label";
import Arrow from "../ui/Arrow";
import CalButton from "../ui/CalButton";
import CopyEmail from "../ui/CopyEmail";
import SplitTarget from "@/components/ui/SplitTarget";

/** The person behind the studio: photo, name, role, short bio and a direct booking button. */
export default async function Founder() {
  const t = await getTranslations("founder");
  const bio = t.raw("bio") as string[];

  return (
    <section id='founder' data-booking='' className='wrap grid-12 gap-y-10 pb-[var(--section)] scroll-mt-16' aria-labelledby='founder-name'>
      <div className='col-span-12 md:col-span-5' data-reveal=''>
        <div className='shape-arch relative aspect-[4/5] overflow-hidden bg-ink'>
          <Image src={SITE.founder.image} alt={SITE.founder.name} fill sizes='(min-width: 768px) 40vw, 100vw' className='object-cover object-[50%_0%]' />
        </div>
      </div>
      <div className='col-span-12 flex flex-col justify-end md:col-span-6 md:col-start-7'>
        <Label>{t("label")}</Label>
        <SplitTarget as='h2' id='founder-name' className='t-h2 mt-6 text-hd' data-split='' text={SITE.founder.name} />
        <p className='t-label mt-4 text-muted'>{t("role")}</p>
        <div className='mt-8 space-y-4 text-[1.0625rem]' data-reveal=''>
          {bio.map((p) => <p key={p} className='max-w-[48ch]'>{p}</p>)}
        </div>
        <div className='mt-10 flex flex-wrap items-center gap-x-6 gap-y-4' data-reveal=''>
          <CalButton className='btn btn-solid'>{t("book")} <Arrow className='btn-arrow size-4' /></CalButton>
          <p className='t-label'>{t("or")} <CopyEmail className='font-semibold' /></p>
        </div>
      </div>
    </section>
  );
}
