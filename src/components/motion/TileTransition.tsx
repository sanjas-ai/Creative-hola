"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Tile from "../tiles/Tile";
import { PAIRS, seeded } from "../tiles/motifs";

type Phase = "idle" | "covering" | "covered" | "revealing";
type TileSpec = { motif: number; rotation: number; bg: string; fg: string };

const COVER_MS = 520;
const REVEAL_MS = 560;
const SPREAD_MS = 260; // max stagger across the screen

/**
 * Page transition: Mallorca tiles flip in from the click point, the next page
 * loads underneath, then they flip away. Web Animations API only (no library).
 * Skipped for reduced motion, modified clicks, new tabs, hashes and same-page links.
 */
export default function TileTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [grid, setGrid] = useState<{ cols: number; rows: number; tiles: TileSpec[] } | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  const phase = useRef<Phase>("idle");
  const origin = useRef({ x: 0.5, y: 0.5 });
  const lastPath = useRef(pathname);

  // Build a grid that fills the viewport (client-only: it's a fixed overlay → no CLS)
  useEffect(() => {
    const build = () => {
      const cols = window.innerWidth < 768 ? 6 : 12;
      const size = window.innerWidth / cols;
      const rows = Math.ceil(window.innerHeight / size);
      const rnd = seeded(Math.floor(Math.random() * 1e6));
      const tiles = Array.from({ length: cols * rows }, () => {
        const [bg, fg] = PAIRS[Math.floor(rnd() * PAIRS.length)];
        return { motif: Math.floor(rnd() * 12), rotation: Math.floor(rnd() * 4) * 90, bg, fg };
      });
      setGrid({ cols, rows, tiles });
    };
    build();
    let t: number;
    const onResize = () => { window.clearTimeout(t); t = window.setTimeout(build, 200); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const animateTiles = (direction: "in" | "out") => {
    const el = layer.current;
    if (!el || !grid) return Promise.resolve();
    const nodes = Array.from(el.children) as HTMLElement[];
    const { cols, rows } = grid;
    const maxD = Math.hypot(cols, rows);
    const ox = origin.current.x * cols;
    const oy = origin.current.y * rows;
    const duration = direction === "in" ? COVER_MS - SPREAD_MS : REVEAL_MS - SPREAD_MS;
    const anims = nodes.map((node, i) => {
      const cx = (i % cols) + 0.5;
      const cy = Math.floor(i / cols) + 0.5;
      const delay = (Math.hypot(cx - ox, cy - oy) / maxD) * SPREAD_MS;
      const shown = { transform: "scale(1.02) rotate(0deg)", opacity: 1 };
      const hidden = { transform: `scale(0) rotate(${direction === "in" ? -90 : 90}deg)`, opacity: 1 };
      return node.animate(direction === "in" ? [hidden, shown] : [shown, hidden], {
        duration,
        delay,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "both",
      }).finished;
    });
    return Promise.all(anims).then(() => undefined);
  };

  // Intercept internal link clicks (capture phase runs before Next's <Link> handler)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page (incl. #hash links)
      if (phase.current !== "idle") { e.preventDefault(); return; }

      e.preventDefault();
      origin.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight };
      phase.current = "covering";
      const el = layer.current;
      if (el) el.style.visibility = "visible";
      animateTiles("in").then(() => {
        phase.current = "covered";
        router.push(url.pathname + url.search + url.hash);
        // Safety: never leave the screen covered
        window.setTimeout(() => { if (phase.current === "covered") reveal(); }, 4000);
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grid, router]);

  const reveal = () => {
    if (phase.current !== "covered") return;
    phase.current = "revealing";
    origin.current = { x: 0.5, y: 0.5 };
    // let the new page paint before uncovering it
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        animateTiles("out").then(() => {
          phase.current = "idle";
          if (layer.current) layer.current.style.visibility = "hidden";
        })
      )
    );
  };

  // New route rendered → uncover
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    reveal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (!grid) return null;
  return (
    <div
      ref={layer}
      aria-hidden='true'
      className='pointer-events-auto fixed inset-0 z-[90] grid content-start overflow-hidden'
      style={{ gridTemplateColumns: `repeat(${grid.cols}, minmax(0, 1fr))`, visibility: "hidden" }}
    >
      {grid.tiles.map((t, i) => (
        <Tile key={i} motif={t.motif} rotation={t.rotation} bg={t.bg} fg={t.fg} style={{ transform: "scale(0)", willChange: "transform" }} />
      ))}
    </div>
  );
}
