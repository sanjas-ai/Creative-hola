import { clientRajola } from "./rajolas";
import { cn } from "@/lib/utils";

type Props = { name: string; brand?: string; /** tiles per side */ repeat?: number; className?: string };

/** The client's own rajola, laid `repeat`×`repeat` so the corner motifs close into rosettes */
export default function ClientRajola({ name, brand, repeat = 1, className }: Props) {
  const id = `cr-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const n = repeat * 100;
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className={cn("block aspect-square", className)} aria-hidden='true' focusable='false'>
      <defs>
        <pattern id={id} width='100' height='100' patternUnits='userSpaceOnUse' dangerouslySetInnerHTML={{ __html: clientRajola(name, brand) }} />
      </defs>
      <rect width={n} height={n} fill={`url(#${id})`} />
    </svg>
  );
}
