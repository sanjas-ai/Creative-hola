"use client";

import { useEffect, useRef, useState } from "react";
import { buildTiles } from "../tiles/motifs";

type Props = { seed: number; cols: number; rows: number; children: React.ReactNode };

/**
 * Progressive enhancement of the hero tile wall.
 * Server/first paint: the SVG wall (children). On capable desktops, after the
 * page is idle, three.js is loaded and a 3D wall replaces it in the same box
 * (zero layout shift). Touch, small screens, reduced motion or no WebGL → SVG stays.
 */
export default function HeroTiles3D({ seed, cols, rows, children }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      setLive(false);
      setEnabled(media.matches && "WebGL2RenderingContext" in window);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || !host.current || !canvas.current) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      if (cancelled || !canvas.current?.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" })) return;
      import("./tiles3d").then(({ createTileWall }) => {
        if (cancelled || !host.current || !canvas.current) return;
        try {
          dispose = createTileWall({
            canvas: canvas.current,
            host: host.current,
            tiles: buildTiles(seed, cols, rows, "all"),
            cols,
            rows,
            headroom: 1.4,
            onFirstFrame: () => setLive(true),
          });
        } catch {
          setLive(false);
        }
      }).catch(() => { if (!cancelled) setLive(false); });
    };
    // wait until the CSS intro of the SVG wall has played, and the browser is idle
    const t = window.setTimeout(() => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 2000 });
      else start();
    }, 1600);
    return () => { cancelled = true; window.clearTimeout(t); dispose?.(); };
  }, [enabled, seed, cols, rows]);

  return (
    <div ref={host} className='relative' data-webgl={live ? "on" : "off"}>
      <div className={live ? "invisible" : undefined}>{children}</div>
      {enabled && (
        <canvas
          ref={canvas}
          aria-hidden='true'
          className={`pointer-events-none absolute bottom-0 left-0 transition-opacity duration-500 ${live ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
