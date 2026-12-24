import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/lib/content";
import ProjectCover from "../ui/ProjectCover";
import Label from "../ui/Label";
import Arrow from "../ui/Arrow";
import SplitTarget from "@/components/ui/SplitTarget";
import { cn } from "@/lib/utils";
import WarpEdge from "@/components/fx/WarpEdge";

export default async function SelectedWork({ projects }: { projects: Project[] }) {
  const t = await getTranslations("work");
  if (!projects.length) return null;

  return (
    <section className='warp-host section-y wrap' aria-labelledby='work-title'>
      <WarpEdge seed={1.3} style='shore' />
      <div className='grid-12 items-start gap-y-6'>
        <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("label")}</Label></div>
        <SplitTarget as='h2' id='work-title' className='t-h2 col-span-12 md:col-span-6' data-split='' text={t("title")} />
        <div className='col-span-12 md:col-span-3 md:self-end md:justify-self-end'>
          <Link href='/projects' className='link-u t-label font-semibold'>
            {t("viewAll")} ({projects.length})
          </Link>
        </div>
      </div>

      <ul className='mt-14 grid-12 gap-y-16 md:mt-20'>
        {projects.map((p, i) => {
          const wide = i % 2 === 0;
          return (
            <li key={p.slug} className={cn("col-span-12", wide ? "md:col-span-7" : "md:col-span-5 md:mt-[18vw] lg:mt-[12vw]")}>
              <Link href={`/projects/${p.slug}`} className='group block'>
                <ProjectCover project={p} shape={wide ? "corner" : "arch"} ratio={wide ? "aspect-[4/3]" : "aspect-[4/5]"} sizes={wide ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 40vw, 100vw"} />
                <div className='mt-5 flex items-baseline justify-between gap-6 border-t border-line pt-4'>
                  <h3 className='t-h3'>{p.title}</h3>
                  <span className='t-label t-num shrink-0 text-muted'>{p.year}</span>
                </div>
                <div className='mt-2 flex items-center justify-between gap-6'>
                  <p className='t-label text-muted'>{p.industry} · {p.scope.join(", ")}</p>
                  <span className='t-label flex shrink-0 items-center gap-1.5 font-semibold'>
                    {t("view")} <Arrow className='size-3.5 transition-transform duration-500 group-hover:translate-x-1' />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
        {/* The open slot: the next card in the grid is the visitor's own project */}
        <li className={cn("col-span-12", projects.length % 2 === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-[18vw] lg:mt-[12vw]")}>
          <Link href='/contact' className='slot-card group flex aspect-[4/3] flex-col justify-between p-6 md:p-10'>
            <span aria-hidden='true' className='slot-tile' />
            <span>
              <span className='t-h2 block max-w-[10ch] text-hd'>{t("slotTitle")}</span>
              <span className='mt-4 block max-w-[34ch] text-muted'>{t("slotText")}</span>
              <span className='btn btn-solid mt-7'>{t("slotCta")} <Arrow className='btn-arrow size-4' /></span>
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
