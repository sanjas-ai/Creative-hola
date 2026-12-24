"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import Tile from "../tiles/Tile";
import Arrow from "../ui/Arrow";
import { THEME_COLORS } from "./themes";
import { cn } from "@/lib/utils";

export type IndexItem = {
  slug: string;
  title: string;
  industry: string;
  scope: string[];
  year: string;
  theme: string;
  glyph: number;
  accent: string;
  cover: { src: string; alt: string; fit: "cover" | "contain" };
};

/**
 * Big project index. Desktop: hovering a row floods it with the project's
 * Mallorca pair and an arch-masked preview follows the cursor.
 * Touch / reduced motion: the cover is shown inline under each title.
 */
export default function ProjectIndex({ items, viewLabel, slot }: { items: IndexItem[]; viewLabel: string; slot?: { title: string; text: string; cta: string } }) {
  const [active, setActive] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Only animate while a visible preview is catching up to the pointer.
  useEffect(() => {
    if (!fine || active === null) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;
      if (preview.current) preview.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      raf = Math.hypot(p.tx - p.x, p.ty - p.y) > 0.25 ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, [fine, active]);

  return (
    <div className='relative'>
      <ul className='border-b border-line'>
        {items.map((p, i) => {
          const c = THEME_COLORS[p.theme] ?? THEME_COLORS.mares;
          return (
            <li key={p.slug} className='border-t border-line'>
              <Link
                href={`/projects/${p.slug}`}
                onPointerEnter={(event) => {
                  if (!fine) return;
                  const p = pos.current;
                  p.tx = event.clientX;
                  p.ty = event.clientY;
                  if (active === null) { p.x = p.tx; p.y = p.ty; }
                  setActive(i);
                }}
                onPointerLeave={() => setActive(null)}
                onBlur={() => setActive(null)}
                className='group relative isolate block overflow-hidden [--tile-bg:var(--hd)] [--tile-fg:var(--bg)] hover:[--tile-bg:var(--row-hd)] hover:[--tile-fg:var(--row-bg)] focus-visible:[--tile-bg:var(--row-hd)] focus-visible:[--tile-fg:var(--row-bg)]'
                style={{ "--row-bg": c.bg, "--row-hd": c.hd, "--row-fg": c.fg } as React.CSSProperties}
              >
                {/* Colour flood */}
                <span aria-hidden='true' className='absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[var(--row-bg)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100 group-focus-visible:scale-y-100' />
                <div className='wrap grid-12 items-center gap-y-4 py-8 transition-colors duration-300 group-hover:text-[var(--row-fg)] group-focus-visible:text-[var(--row-fg)] md:py-12'>
                  <div className='col-span-12 flex items-center gap-3 md:col-span-2'>
                    <Tile motif={p.glyph} bg='var(--tile-bg)' fg='var(--tile-fg)' className='w-8 md:w-14 transition-colors' />
                    <span className='t-num font-display text-lg font-bold'>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className='col-span-12 min-w-0 text-[clamp(1.9rem,8.5vw,4rem)] font-medium leading-none tracking-[-0.055em] md:text-[clamp(2.5rem,5.7vw,7rem)] transition-[transform,color] duration-500 ease-[var(--ease-out-expo)] md:group-hover:translate-x-2 group-hover:text-[var(--row-hd)] group-focus-visible:text-[var(--row-hd)] md:col-span-7'>
                    {p.title}
                  </h2>
                  <div className='col-span-12 flex flex-wrap items-end justify-between gap-4 md:col-span-3 md:flex-col md:items-end'>
                    <p className='t-label md:text-right'>{p.industry}<br />{p.year}</p>
                    <span className='t-label flex shrink-0 items-center gap-2 whitespace-nowrap font-semibold'>{viewLabel} <Arrow className='size-3.5 transition-transform duration-500 group-hover:translate-x-1' /></span>
                  </div>
                  {/* Inline cover on touch / small screens */}
                  {/* CSS decides (not JS) so server and client render the same layout: zero CLS */}
                  {p.cover.src && (
                    <div className='shape-corner relative col-span-12 aspect-[16/10] overflow-hidden [@media(pointer:fine)_and_(min-width:1024px)_and_(prefers-reduced-motion:no-preference)]:hidden' style={{ backgroundColor: p.cover.fit === "contain" ? p.accent : undefined, "--corner-y": "67%" } as React.CSSProperties}>
                      <Image src={p.cover.src} alt={p.cover.alt} fill sizes='100vw' className={p.cover.fit === "contain" ? "object-contain p-[12%]" : "object-cover"} />
                    </div>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
        {/* The open slot: the next row is the visitor's own project */}
        {slot && (
          <li className='border-t border-line'>
            <Link href='/contact' className='group block'>
              <div className='wrap grid-12 items-center gap-y-4 py-8 md:py-12'>
                <div className='col-span-12 flex items-center gap-3 md:col-span-2'>
                  <span aria-hidden='true' className='slot-tile w-8 md:w-14' />
                  <span className='t-num font-display text-lg font-bold text-muted'>{String(items.length + 1).padStart(2, "0")}</span>
                </div>
                <p className='col-span-12 min-w-0 text-[clamp(1.9rem,8.5vw,4rem)] font-medium leading-none tracking-[-0.055em] md:text-[clamp(2.5rem,5.7vw,7rem)] text-muted transition-[transform,color] duration-500 ease-[var(--ease-out-expo)] md:group-hover:translate-x-2 group-hover:text-hd md:col-span-7'>
                  {slot.title}
                </p>
                <div className='col-span-12 flex flex-wrap items-end justify-between gap-4 md:col-span-3 md:flex-col md:items-end'>
                  <p className='t-label max-w-[28ch] md:text-right'>{slot.text}</p>
                  <span className='t-label flex items-center gap-2 font-semibold'>{slot.cta} <Arrow className='size-3.5 transition-transform duration-500 group-hover:translate-x-1' /></span>
                </div>
              </div>
            </Link>
          </li>
        )}
      </ul>

      {/* Floating arch preview (desktop) */}
      {fine && (
        <div ref={preview} aria-hidden='true' className='pointer-events-none fixed left-0 top-0 z-30 w-[min(22vw,22rem)]'>
          <div className={cn("shape-arch relative aspect-[4/5] overflow-hidden transition-[opacity,scale] duration-500 ease-[var(--ease-out-expo)]", active === null ? "scale-75 opacity-0" : "scale-100 opacity-100")}>
            {items.map((p, i) => (
              <div key={p.slug} className={cn("absolute inset-0 transition-opacity duration-300", active === i ? "opacity-100" : "opacity-0")} style={{ backgroundColor: p.cover.fit === "contain" ? p.accent : "#000" }}>
                {p.cover.src && <Image src={p.cover.src} alt='' fill sizes='22vw' className={p.cover.fit === "contain" ? "object-contain p-[14%]" : "object-cover"} />}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
