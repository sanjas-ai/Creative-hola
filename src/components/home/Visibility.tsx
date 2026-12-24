import { getTranslations } from "next-intl/server";
import Label from "../ui/Label";
import SearchDemo from "./SearchDemo";
import SplitTarget from "@/components/ui/SplitTarget";
import WarpEdge from "@/components/fx/WarpEdge";

export default async function Visibility() {
  const t = await getTranslations("visibility");
  const pillars = t.raw("pillars") as { k: string; v: string }[];

  return (
    <section className='warp-host theme-ink section-y' aria-labelledby='visibility-title'>
      <WarpEdge seed={2.7} style='stone' />
      <div className='wrap grid-12 gap-y-14'>
        <div className='col-span-12 lg:col-span-5'>
          <Label>{t("label")}</Label>
          <SplitTarget as='h2' id='visibility-title' className='t-h2 mt-6 text-hd' data-split='' text={t("title")} />
          <p className='t-lead mt-8 max-w-[38ch] text-muted' data-reveal=''>{t("lead")}</p>
          <dl className='mt-10 border-b border-line' data-reveal='stagger'>
            {pillars.map((p) => (
              <div key={p.k} className='flex items-baseline justify-between gap-6 border-t border-line py-4'>
                <dt className='font-display text-3xl font-extrabold tracking-tight text-hd'>{p.k}</dt>
                <dd className='t-label text-right text-muted'>{p.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className='col-span-12 lg:col-span-6 lg:col-start-7'>
          <SearchDemo
            query={t("query")}
            searchLabel={t("search")}
            resultsLabel={t("results")}
            site={t("yourSite")}
            title={t("yourTitle")}
            desc={t("yourDesc")}
            aiLabel={t("aiLabel")}
            aiText={t("aiText")}
            aiSource={t("aiSource")}
            note={t("note")}
          />
        </div>
      </div>
    </section>
  );
}
