import { getTranslations } from "next-intl/server";
import Label from "../ui/Label";
import SplitTarget from "@/components/ui/SplitTarget";
import TileField from "../tiles/TileField";

export default async function Manifesto() {
  const t = await getTranslations("manifesto");
  return (
    <section data-grow-target='' className='theme-mar pb-[var(--section)]' aria-labelledby='manifesto-label'>
      <TileField seed={21} cols={24} colsMobile={12} />
      <div className='wrap grid-12 gap-y-8 pt-[var(--section)]'>
        <div className='col-span-12 md:col-span-3 md:pt-3'>
          <Label><span id='manifesto-label'>{t("label")}</span></Label>
        </div>
        <SplitTarget as='p' className='t-statement col-span-12 text-hd md:col-span-9' data-split='' text={t("text")} />
      </div>
    </section>
  );
}
