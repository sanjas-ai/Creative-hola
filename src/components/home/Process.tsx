import { getTranslations } from "next-intl/server";
import Label from "../ui/Label";
import SplitTarget from "@/components/ui/SplitTarget";
import Tile from "../tiles/Tile";
import { BuildMotif } from "../tiles/motifs";
import WarpEdge from "@/components/fx/WarpEdge";

type Step = { name: string; desc: string };

/** Mobile: stacked. Desktop: pinned, horizontally scrubbed track. */
export default async function Process(_: { index?: string }) {
  void _;
  const t = await getTranslations("process");
  const steps = t.raw("steps") as Step[];

  return (
    // Outer div is React-owned: GSAP's pin wrapper goes inside it, so React can always unmount cleanly
    <div className='warp-host theme-teula'>
      <WarpEdge seed={5.9} style='stone' />
      <section data-hscroll='' className='relative overflow-hidden' aria-labelledby='process-title'>
        <div className='lg:flex lg:h-[100svh] lg:items-center'>
          <div data-hscroll-track='' className='flex flex-col lg:w-max lg:flex-row lg:items-stretch'>
            <div className='wrap pt-[var(--section)] lg:flex lg:w-[40vw] lg:max-w-none lg:shrink-0 lg:flex-col lg:justify-center lg:py-0 lg:pr-[5vw]'>
              <Label>{t("label")}</Label>
              <SplitTarget as='h2' id='process-title' className='t-h2 mt-6 max-w-[11ch] text-hd' data-split='' text={t("title")} />
            </div>
            <ol className='wrap grid pb-[var(--section)] pt-12 lg:flex lg:w-auto lg:max-w-none lg:p-0 lg:pr-[8vw]'>
              {steps.map((s, i) => (
                <li
                  key={s.name}
                  className='flex flex-col justify-between gap-8 border-t border-line py-8 lg:h-[64svh] lg:w-[28vw] lg:min-w-[21rem] lg:border-l lg:border-t-0 lg:px-9 lg:py-2'
                  data-reveal=''
                >
                  <div className='flex items-start justify-between gap-6'>
                    <span className='t-num font-display text-[clamp(4.5rem,10vw,10rem)] font-black leading-[0.8] tracking-[-0.06em] text-hd'>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* The rajola assembles one quarter per step */}
                    <Tile motif={0} bg='transparent' fg='var(--hd)' className='w-16 shrink-0 outline outline-1 outline-[var(--line)] md:w-20'>
                      <BuildMotif step={i + 1} />
                    </Tile>
                  </div>
                  <div>
                    <h3 className='t-h3 text-hd'>{s.name}</h3>
                    <p className='mt-3 max-w-[34ch]'>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
