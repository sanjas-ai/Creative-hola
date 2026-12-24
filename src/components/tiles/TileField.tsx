"use client";

import Tile from "./Tile";
import { buildTiles } from "./motifs";
import { cn } from "@/lib/utils";

type Props = {
  seed: number;
  /** Columns on desktop / mobile */
  cols: number;
  colsMobile: number;
  rows?: number;
  /** "theme": section colours (+ inverted + accent tiles). "all": every Mallorca pair. */
  palette?: "theme" | "all";
  /** "css": animate on first paint (above the fold). "scroll": assemble when scrolled into view. */
  intro?: "css" | "scroll" | "none";
  className?: string;
};

/**
 * A wall of rajoles. Deterministic (seeded) so it renders identically on
 * server and client: no hydration mismatch, no layout shift.
 */
export default function TileField({ seed, cols, colsMobile, rows = 1, palette = "theme", intro = "scroll", className }: Props) {
  const mobileCount = colsMobile * rows;
  const tiles = buildTiles(seed, cols, rows, palette).map((t, i) => ({ ...t, i }));

  return (
    <div
      aria-hidden='true'
      data-tiles={intro === "scroll" ? "" : undefined}
      className={cn("tile-field grid w-full", className)}
      style={{ "--cols": cols, "--cols-m": colsMobile } as React.CSSProperties}
    >
      {tiles.map((t) => (
        <Tile
          key={t.i}
          motif={t.motif}
          rotation={t.rotation}
          bg={t.bg}
          fg={t.fg}
          className={cn(intro === "css" && "tile-intro", t.i >= mobileCount && "max-md:hidden")}
          style={intro === "css" ? ({ "--d": `${0.35 + t.delay}s` } as React.CSSProperties) : undefined}
        />
      ))}
    </div>
  );
}
