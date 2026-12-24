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
    <section id='work' className='warp-host wrap pt-14 pb-[var(--section)] md:pt-24' aria-labelledby='work-title'>
      <WarpEdge seed={1.3} style='shore' />
      <div className='grid-12 items-start gap-y-6'>
        <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("label")}</Label></div>
        <SplitTarget as='h2' id='work-title' className='col-span-12 text-[clamp(2.2rem,4.8vw,5rem)] font-medium leading-none tracking-[-0.055em] md:col-span-6' data-split='' text={t("title")} />
        <div className='col-span-12 md:col-span-3 md:self-end md:justify-self-end'>
          <Link href='/projects' className='link-u t-label font-semibold'>
            {t("viewAll")} ({projects.length})
          </Link>
        </div>
      </div>

      <ul className='mt-10 grid-12 gap-y-14 md:mt-16'>
        {projects.map((p, i) => {
          const wide = i % 2 === 0;
          const feature = wide && i === projects.length - 1;
          return (
            <li key={p.slug} className={cn("col-span-12", feature ? "md:col-span-10 md:col-start-2" : wide ? "md:col-span-7" : "md:col-span-5 md:mt-[18vw] lg:mt-[12vw]")}>
              <Link href={`/projects/${p.slug}`} className='group block'>
                <div className='t-label mb-3 flex items-center justify-between border-t border-line pt-3'>
                  <span className='t-num text-accent'>{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                  <span>{p.industry}</span>
                </div>
                <ProjectCover reveal={false} project={p} ratio={feature ? "aspect-[3/2] md:aspect-[2/1]" : wide ? "aspect-[3/2]" : "aspect-square"} sizes={feature ? "85vw" : wide ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 40vw, 100vw"} />
                <div className='mt-5 flex items-baseline justify-between gap-6'>
                  <h3 className='t-h3'>{p.title}</h3>
                  <span className='t-label t-num shrink-0 text-muted'>{p.year}</span>
                </div>
                <div className='mt-3 flex flex-wrap items-start justify-between gap-4'>
                  <p className='max-w-[48ch] text-base leading-snug text-muted'>{p.description}</p>
                  <span className='t-label flex shrink-0 items-center gap-1.5 font-semibold'>
                    {t("view")} <Arrow className='size-3.5 transition-transform duration-500 group-hover:translate-x-1' />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
