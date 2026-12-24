"use client";

import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

type CalFn = ((...args: unknown[]) => void) & { loaded?: boolean; ns?: Record<string, unknown>; q?: unknown[][] };
declare global { interface Window { Cal?: CalFn } }

/** Cal.com's official loader, run only on first click so the site stays light. */
function loadCal(): CalFn {
  const w = window;
  if (!w.Cal) {
    const C = function (...args: unknown[]) {
      const cal = w.Cal!;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const s = document.createElement("script");
        s.src = "https://app.cal.com/embed/embed.js";
        s.async = true;
        document.head.appendChild(s);
        cal.loaded = true;
      }
      cal.q!.push(args);
    } as CalFn;
    w.Cal = C;
    w.Cal("init", { origin: "https://cal.com" });
    // Brand the booker: calç background, ink actions, square corners like the rest of the site
    w.Cal("ui", {
      theme: "light",
      cssVarsPerTheme: {
        light: { "cal-brand": "#15120e", "cal-brand-text": "#f3eee4", "cal-bg": "#f3eee4", "cal-bg-muted": "#ebe4d6", "cal-bg-subtle": "#ebe4d6", "cal-bg-emphasis": "#e4dccb", "cal-border-subtle": "#ddd3c1", radius: "0px" },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }
  return w.Cal;
}

/**
 * Opens the free 30-minute consultation as a Cal.com popup over the page.
 * A real link underneath: with JS off, modifier-click or if the popup fails, it opens cal.com.
 */
/** Warm up the booker (script + calendar) so the popup opens instantly. */
export function preloadCal() {
  try { loadCal()("preload", { calLink: SITE.cal.link }); } catch { /* ignore */ }
}

export function openCal() {
  try {
    loadCal()("modal", { calLink: SITE.cal.link, config: { layout: "month_view" } });
  } catch {
    window.open(SITE.cal.url, "_blank", "noopener");
  }
}

export default function CalButton({ children, className, ...rest }: { children: React.ReactNode; className?: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={SITE.cal.url}
      target='_blank'
      rel='noopener noreferrer'
      className={cn(className)}
      data-umami-event='book-call'
      onPointerEnter={preloadCal}
      onFocus={preloadCal}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        openCal();
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
