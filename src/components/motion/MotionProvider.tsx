"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const idle = (cb: () => void) => {
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 1200 });
  else setTimeout(cb, 200);
};

type Engine = typeof import("./engine");
let enginePromise: Promise<Engine> | null = null;
const loadEngine = () => (enginePromise ??= import("./engine"));

/**
 * Tiny client stub: the GSAP/Lenis engine is code-split and loaded when the
 * browser is idle after hydration, so it never blocks first paint or input.
 */
export default function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.remove("motion-ready");
    let cancelled = false;
    // Safety net: if the engine never boots, show all content
    const fallback = window.setTimeout(() => {
      if (!root.classList.contains("motion-ready")) root.classList.add("motion-off");
    }, 6000);
    let cleanup: (() => void) | undefined;


    idle(async () => {
      if (cancelled) return;
      const engine = await loadEngine().catch(() => null);
      if (!engine) { root.classList.add("motion-off"); return; }
      if (cancelled) return;
      engine.startSmoothScroll();
      const run = () => { if (!cancelled) cleanup = engine.animatePage(); };
      if (document.fonts?.status === "loaded") run();
      else document.fonts.ready.then(run);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
