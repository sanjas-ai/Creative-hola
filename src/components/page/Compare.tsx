import { getTranslations } from "next-intl/server";
import Label from "../ui/Label";
import SplitTarget from "@/components/ui/SplitTarget";
import WarpEdge from "@/components/fx/WarpEdge";

type Row = { k: string; a: string; b: string; c: string };

/** Honest comparison table: template/builder vs traditional agency vs us. A real <table> so search and AI engines can read it. */
export default async function Compare() {
  const t = await getTranslations("compare");
  const rows = t.raw("rows") as Row[];
  const cols = t.raw("cols") as string[];

  return (
    <section className='warp-host theme-ink section-y' aria-labelledby='compare-title'>
      <WarpEdge seed={10.3} style='stone' />
      <div className='wrap'>
        <div className='grid-12 gap-y-6'>
          <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("label")}</Label></div>
          <div className='col-span-12 md:col-span-9'>
            <SplitTarget as='h2' id='compare-title' className='t-h2 max-w-[16ch] text-hd' data-split='' text={t("title")} />
            <p className='t-lead mt-6 max-w-[52ch]'>{t("lead")}</p>
          </div>
        </div>

        <div className='mt-12 md:mt-16 md:overflow-x-auto'>
          <table className='compare w-full border-collapse text-left md:min-w-[46rem]'>
            <caption className='sr-only'>{t("title")}</caption>
            <thead>
              <tr>
                <th scope='col' className='w-[22%]'><span className='sr-only'>{t("criterion")}</span></th>
                <th scope='col'>{cols[0]}</th>
                <th scope='col'>{cols[1]}</th>
                <th scope='col' className='is-us'>{cols[2]}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.k}>
                  <th scope='row'>{r.k}</th>
                  <td data-label={cols[0]}>{r.a}</td>
                  <td data-label={cols[1]}>{r.b}</td>
                  <td data-label={cols[2]} className='is-us'>{r.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
