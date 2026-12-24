import Image from "next/image";
import { getTranslations } from "next-intl/server";
import Label from "../ui/Label";
import SplitTarget from "@/components/ui/SplitTarget";
import WarpEdge from "@/components/fx/WarpEdge";

export default async function Testimonial() {
  const t = await getTranslations("testimonial");
  return (
    <section className='warp-host section-y wrap' aria-labelledby='testimonial-label'>
      <WarpEdge seed={3.4} style='shore' />
      <div className='grid-12 gap-y-8'>
        <div className='col-span-12 md:col-span-3 md:pt-3'>
          <Label><span id='testimonial-label'>{t("label")}</span></Label>
        </div>
        <figure className='col-span-12 md:col-span-9'>
          <blockquote>
            <SplitTarget as='p' className='t-statement' data-split='' text={`“${t("quote")}”`} />
          </blockquote>
          <figcaption className='mt-10 flex items-center gap-4' data-reveal=''>
            <Image src='/images/people/paula-mas-boned.webp' alt='' width={56} height={56} className='size-14 object-cover' />
            <span>
              <span className='block font-display text-lg font-bold'>{t("name")}</span>
              <span className='t-label text-muted'>{t("role")}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
