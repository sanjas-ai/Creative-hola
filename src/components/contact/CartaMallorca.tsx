"use client";

import { useEffect, useRef, useState } from "react";
import { CARTA, COAST, GRATICULE, PALMA_COORDS, RINGS, RING_LABELS, TOWNS } from "@/data/carta";

type Props = {
  label: string;
  title: string;
  lead: string;
  pin: string;
  open: string;
  mapsUrl: string;
  credit: string;
};

const { W, H, km20 } = CARTA;
const PALMA = TOWNS.find((t) => t.id === "palma")!;
const OTHERS = TOWNS.filter((t) => t.id !== "palma");
// Small screens: crop to the island so labels stay legible
const VIEW_WIDE = `0 0 ${W} ${H}`;
const VIEW_TIGHT = "150 50 650 490";
// Labels that read better on the left of their dot (avoid neighbours)
const LEFT = new Set(["pollenca", "valldemossa", "andratx"]);

/**
 * "Carta de Mallorca": an editorial map plate.
 * Coastline from OpenStreetMap, towns at verified coordinates, distance rings computed
 * as great circles from Palma. The terracotta square — the brand's full stop — marks the studio.
 * The coast draws itself once on entering the viewport; hover a town to see its distance from Palma.
 */
export default function CartaMallorca({ label, title, lead, pin, open, mapsUrl, credit }: Props) {
  const fig = useRef<HTMLElement>(null);
  const [view, setView] = useState(VIEW_WIDE);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const el = fig.current;
    if (!el) return;
    const mq = matchMedia("(max-width: 767px)");
    const apply = () => setView(mq.matches ? VIEW_TIGHT : VIEW_WIDE);
    apply();
    mq.addEventListener("change", apply);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => { mq.removeEventListener("change", apply); io.disconnect(); };
  }, []);

  return (
    <section className='wrap section-y' aria-labelledby='carta-title'>
      <div className='grid-12 gap-y-12'>
        {/* Text */}
        <div className='col-span-12 lg:col-span-4 lg:row-start-1'>
          <p className='t-label flex items-center gap-2'><span aria-hidden='true' className='inline-block size-2 bg-accent' />{label}</p>
          <h2 id='carta-title' className='t-h2 mt-5 max-w-[14ch] text-hd'>
            {title.replace(/\.$/, "")}<span className='dot'>.</span>
          </h2>
          <p className='t-lead mt-6 max-w-[38ch]'>{lead}</p>
        </div>

        <a href={mapsUrl} target='_blank' rel='noopener noreferrer' className='link-u t-label col-span-12 self-end justify-self-start lg:col-span-4 lg:row-start-2'>{open} ↗</a>

        {/* The plate */}
        <figure ref={fig} className='carta col-span-12 lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1' data-active={active ?? undefined}>
          <svg viewBox={view} role='img' aria-labelledby='carta-svg-title' className='block h-auto w-full'>
            <title id='carta-svg-title'>{`${pin}. ${PALMA_COORDS}.`}</title>
            <defs>
              <pattern id='carta-hatch' width='7' height='7' patternUnits='userSpaceOnUse'>
                <line x1='0' y1='3.5' x2='7' y2='3.5' className='carta-hatch-line' />
              </pattern>
              <mask id='carta-sea' maskUnits='userSpaceOnUse' x='0' y='0' width={W} height={H}>
                <rect width={W} height={H} fill='white' />
                {/* keep a calm band of water around the coast */}
                <path d={COAST} fill='black' stroke='black' strokeWidth='16' strokeLinejoin='round' />
              </mask>
              <clipPath id='carta-frame'><rect x='24' y='24' width={W - 48} height={H - 48} /></clipPath>
            </defs>

            <g clipPath='url(#carta-frame)'>
              {/* Sea: engraved lines */}
              <rect className='carta-sea' width={W} height={H} fill='url(#carta-hatch)' mask='url(#carta-sea)' />

              {/* Graticule */}
              <g className='carta-grat'>
                {GRATICULE.lon.map((g) => <line key={g.label} x1={g.x} y1='24' x2={g.x} y2={H - 24} />)}
                {GRATICULE.lat.map((g) => <line key={g.label} x1='24' y1={g.y} x2={W - 24} y2={g.y} />)}
              </g>

              {/* Distance rings from Palma */}
              <g className='carta-rings'>
                {RINGS.map((r) => <path key={r.km} d={r.d} />)}
              </g>

              {/* Island */}
              <path className='carta-coast' d={COAST} pathLength={1} />

              <g className='carta-ring-labels'>
                {RING_LABELS.map((r) => (
                  <text key={r.km} x={r.x} y={r.y} dy='-6' textAnchor='middle'>{r.km} km</text>
                ))}
              </g>

              {/* Towns */}
              <g className='carta-towns'>
                {OTHERS.map((t, i) => (
                  <g
                    key={t.id}
                    className={`carta-town${active === t.id ? " is-active" : ""}`}
                    data-town={t.id}
                    transform={`translate(${t.x} ${t.y})`}
                    style={{ "--i": i } as React.CSSProperties}
                    onPointerEnter={() => setActive(t.id)}
                    onPointerLeave={() => setActive(null)}
                  >
                    <circle r='12' className='carta-hit' />
                    <circle r='2.6' className='carta-dot' />
                    <text x={LEFT.has(t.id) ? -7 : 7} y='4' textAnchor={LEFT.has(t.id) ? "end" : "start"} className='carta-name'>{t.name}</text>
                    <text x={LEFT.has(t.id) ? -7 : 7} y='18' textAnchor={LEFT.has(t.id) ? "end" : "start"} className='carta-km'>{t.km} km</text>
                  </g>
                ))}
              </g>

              {/* The studio: the brand's full stop */}
              <g className='carta-studio' transform={`translate(${PALMA.x} ${PALMA.y})`}>
                <rect className='carta-pulse' x='-6' y='-6' width='12' height='12' />
                <rect className='carta-sq' x='-5.5' y='-5.5' width='11' height='11' />
                <text x='4' y='28' className='carta-palma'>Palma</text>
                <text x='4' y='43' className='carta-studio-name'>Creative Hola</text>
              </g>
            </g>

            {/* Frame, coordinates, cartouche */}
            <rect className='carta-frame' x='24' y='24' width={W - 48} height={H - 48} />
            <g className='carta-coords'>
              {GRATICULE.lon.map((g) => <text key={g.label} x={g.x} y='17' textAnchor='middle'>{g.label}</text>)}
              {GRATICULE.lat.map((g) => <text key={g.label} x='17' y={g.y} textAnchor='middle' transform={`rotate(-90 17 ${g.y})`}>{g.label}</text>)}
            </g>

            <g className='carta-north' transform={`translate(${W - 70} 76)`}>
              <path d='M0 -22 L6 4 L0 0 L-6 4 Z' />
              <text y='22' textAnchor='middle'>N</text>
            </g>

            <g className='carta-cartouche' transform={`translate(52 ${H - 120})`}>
              <text className='carta-title' y='0'>Mallorca</text>
              <text className='carta-sub' y='22'>Illes Balears · Mar Mediterrània</text>
              <text className='carta-sub' y='40'>{PALMA_COORDS}</text>
              <g transform='translate(0 58)'>
                <rect className='carta-scale-a' width={km20 / 2} height='5' />
                <rect className='carta-scale-b' x={km20 / 2} width={km20 / 2} height='5' />
                <text className='carta-sub' x='0' y='20'>0</text>
                <text className='carta-sub' x={km20 / 2} y='20' textAnchor='middle'>10</text>
                <text className='carta-sub' x={km20} y='20' textAnchor='middle'>20 km</text>
              </g>
            </g>
          </svg>
          <figcaption className='t-label mt-3 flex justify-between gap-4 text-muted'>
            <span>{pin}</span>
            <span>{credit}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
