"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Sticky table of contents; highlights the section being read. */
export default function Toc({ items, label }: { items: TocItem[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <p className='t-label flex items-center gap-2.5'><span aria-hidden='true' className='inline-block size-2.5 bg-accent' />{label}</p>
      <ol className='mt-4 space-y-1 border-l-2 border-line'>
        {items.filter((i) => i.level === 2).map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={cn(
                "-ml-0.5 block border-l-2 py-1.5 pl-4 text-[0.9rem] leading-snug transition-colors",
                active === i.id ? "border-terracota font-semibold text-fg" : "border-transparent text-muted hover:text-fg"
              )}
            >
              {i.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
