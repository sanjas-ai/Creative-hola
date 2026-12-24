import Image from "next/image";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import LensLayer from "../fx/LensLayer";

/** Fixed-ratio media frame (no CLS) with unmask-on-scroll. */
export default function ProjectCover({
  project,
  sizes,
  ratio = "aspect-[4/3]",
  priority,
  reveal = true,
  shape = "rect",
  className,
  lens = true,
}: {
  lens?: boolean;
  shape?: "rect" | "arch" | "corner" | "leaf";
  project: Project;
  sizes: string;
  ratio?: string;
  priority?: boolean;
  reveal?: boolean;
  className?: string;
}) {
  const { cover, accent } = project;
  const contain = cover.fit === "contain";
  return (
    <div className={cn("relative overflow-hidden", ratio, shape !== "rect" && `shape-${shape}`, className)} style={{ backgroundColor: contain ? accent : "rgb(0 0 0 / 0.08)" }} {...(reveal ? { "data-clip": "" } : {})}>
      {cover.src && (
        <div data-clip-img='' className='absolute inset-0 transition-transform duration-[1.1s] ease-[var(--ease-out-expo)] group-hover:scale-[1.035]'>
          <Image src={cover.src} alt={cover.alt} fill sizes={sizes} priority={priority} className={contain ? "object-contain p-[14%]" : "object-cover"} />
          {lens && <LensLayer />}
        </div>
      )}
    </div>
  );
}
