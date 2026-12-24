import { MOTIFS } from "./motifs";
import { cn } from "@/lib/utils";

type Props = {
  motif?: number;
  rotation?: number;
  bg?: string;
  fg?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

/** One square tile. Hover rotation is applied to the inner <g> (see globals.css .tile). */
export default function Tile({ motif = 0, rotation = 0, bg = "var(--bg)", fg = "var(--hd)", className, style, children }: Props) {
  return (
    <svg viewBox='0 0 100 100' className={cn("tile block aspect-square shrink-0", /(^|\s)(max-\w+:)?w-/.test(className ?? "") ? null : "w-full", className)} style={{ background: bg, color: fg, ...style }} aria-hidden='true' focusable='false'>
      <g fill='currentColor' data-r={rotation} style={{ "--r": `${rotation}deg` } as React.CSSProperties}>
        {children ?? MOTIFS[motif % MOTIFS.length]}
      </g>
    </svg>
  );
}
