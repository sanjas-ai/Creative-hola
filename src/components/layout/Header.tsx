"use client";

import CopyEmail from "@/components/ui/CopyEmail";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import Wordmark from "../ui/Wordmark";
import LocaleSwitch from "./LocaleSwitch";
import LocalTime from "../ui/LocalTime";
import { SITE } from "@/data/site";
import { GRAIN, RAJOLA_DEFS, floor } from "../tiles/rajolas";
import { getLenis } from "../motion/lenis-store";
import { gsap, prefersReducedMotion } from "../motion/gsap";
import { cn } from "@/lib/utils";

// Tile wipe for the mobile menu: a rajola floor (border frame + field) laid across the screen
const WIPE_COLS = 5;
// Rows fill the space under the header with near-square tiles
const wipeRows = () => {
  if (typeof window === "undefined") return 11;
  const head = document.querySelector("header")?.getBoundingClientRect().height || 64;
  return Math.max(6, Math.round((window.innerHeight - head) / (window.innerWidth / WIPE_COLS)));
};

/** Link label that rolls up letter by letter on hover (the duplicate is decorative) */
function Roll({ text }: { text: string }) {
  return (
    <span className='roll'>
      <span className='sr-only'>{text}</span>
      <span aria-hidden='true' className='roll-track'>
        {[...text].map((ch, i) => (
          <span key={i} className='roll-ch' style={{ "--i": i } as React.CSSProperties}>
            <span>{ch === " " ? "\u00a0" : ch}</span>
            <span>{ch === " " ? "\u00a0" : ch}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

const LINKS = [
  { href: "/services", key: "services" },
  { href: "/pricing", key: "pricing" },
  { href: "/projects", key: "work" },
  { href: "/about", key: "studio" },
  { href: "/blog", key: "journal" },
  { href: "/contact", key: "contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // keeps the panel in the DOM while it closes
  const [rows, setRows] = useState(11); // rajola floor rows, sized to the screen on open
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const [intro, setIntro] = useState(true);

  // "T" → "Turmeda" once, shortly after load
  useEffect(() => {
    const t = window.setTimeout(() => setIntro(false), 650);
    return () => window.clearTimeout(t);
  }, []);

  // Hide on scroll down, show on scroll up — based on accumulated travel, so
  // smooth-scroll deceleration (tiny per-frame deltas) never toggles it back.
  useEffect(() => {
    let last = window.scrollY;
    let travel = 0;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - last;
        last = y;
        ticking = false;
        setScrolled(y > 8);
        setCompact(y > 120);
        if (y < 160) { setHidden(false); travel = 0; return; }
        if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
        travel += delta;
        if (travel > 48) setHidden(true);
        else if (travel < -24) setHidden(false);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
    const onChange = () => { if (desktop.matches) close(); };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [close]);

  const toggle = () => {
    try { navigator.vibrate?.(8); } catch { /* not supported */ }
    if (!open) setRows(wipeRows());
    setOpen((v) => !v);
  };
  // Mount on open; GSAP plays the wipe in, and on close fades the panel out before unmounting
  useEffect(() => { if (open) setMounted(true); }, [open]);
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!mounted || !panel) return;
    const q = gsap.utils.selector(panel);
    const tiles = q(".mmenu-wipe > span"), grain = q(".mmenu-grain"), veil = q(".mmenu-veil"), links = q(".mmenu-link"), foot = q(".mmenu-foot");
    if (open) {
      gsap.set(panel, { autoAlpha: 1 });
      if (prefersReducedMotion()) { gsap.set(tiles, { scale: 1 }); gsap.set(grain, { opacity: 1 }); gsap.set(veil, { opacity: 1 }); gsap.set(foot, { opacity: 1 }); gsap.set(links, { y: 0, yPercent: 0, opacity: 1 }); return; }
      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });
      tl.fromTo(grain, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, 0.15)
        .fromTo(tiles, { scale: 0, rotate: -45 }, { scale: 1.01, rotate: 0, duration: 0.5, ease: "power3.out", stagger: { grid: [rows, WIPE_COLS], from: [1, 0], amount: 0.3 } }, 0)
        .fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.32, ease: "power2.inOut" }, 0.27)
        .fromTo(links, { y: 0, yPercent: 110, opacity: 0 }, { y: 0, yPercent: 0, opacity: 1, duration: 0.55, ease: "expo.out", stagger: 0.035 }, 0.32)
        .fromTo(foot, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.52);
      return () => { tl.kill(); };
    }
    // Close mirrors the entrance: links drop, the ink lifts off the rajolas, the tiles fold back into the burger
    if (prefersReducedMotion()) { setMounted(false); return; }
    const tl = gsap.timeline({ onComplete: () => setMounted(false) });
    tl.to([links, foot], { opacity: 0, yPercent: 30, duration: 0.18, ease: "power2.in", stagger: 0.012 })
      .to(veil, { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 0.15)
      .to(grain, { opacity: 0, duration: 0.25, ease: "power1.in" }, 0.25)
      .to(tiles, { scale: 0, rotate: 45, duration: 0.28, ease: "power3.in", stagger: { grid: [rows, WIPE_COLS], from: [0, 1], amount: 0.16 } }, 0.18);
    return () => { tl.kill(); };
  }, [open, mounted, rows]);
  useEffect(() => { close(); }, [pathname, close]);

  useEffect(() => {
    const lenis = getLenis();
    if (!open) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a, button") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === "Tab") {
        const items = [toggleRef.current!, ...focusables()];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[translate,background-color,border-color] duration-500 ease-[var(--ease-out-expo)]",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          // Always a solid bar: readable over every coloured section
          open ? "theme-ink border-b border-transparent" : "theme-mares border-b",
          !open && (scrolled ? "border-line" : "border-transparent")
        )}
      >
        <div className='wrap grid h-[var(--header-h)] grid-cols-[auto_1fr] items-center gap-6 xl:grid-cols-[1fr_1fr_auto]'>
          <Link href='/' aria-label={`Turmeda, ${t("home")}`} className='wm-link justify-self-start whitespace-nowrap py-2'>
            <Wordmark compact={!open && (intro || compact)} />
          </Link>

          <p className='t-label t-num hidden items-center gap-2 whitespace-nowrap xl:flex'>
            <span aria-hidden='true' className='inline-block size-2 bg-terracota' />
            Palma de Mallorca <LocalTime withZone={false} />
          </p>

          <div className='flex items-center justify-self-end gap-4 lg:gap-6'>
            <nav aria-label={t("primary")} className='hidden lg:block'>
              <ul className='nav-desk t-label relative flex items-center gap-6 whitespace-nowrap xl:gap-8'>
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className='nav-link relative flex min-h-11 items-center'
                    >
                      <Roll text={t(l.key)} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <LocaleSwitch className='hidden border-l border-line pl-5 lg:flex' />
            <button
              ref={toggleRef}
              type='button'
              className='-mr-2 grid h-11 w-12 place-items-center lg:hidden'
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? t("close") : t("menu")}
              onClick={toggle}
            >
              {/* Two long hairlines that cross into an X */}
              <span aria-hidden='true' className='relative block h-[9px] w-8'>
                <span className={cn("absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]", open && "translate-y-[3.75px] rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]", open && "-translate-y-[3.75px] -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — sibling of <header> so `fixed` is relative to the viewport.
          Opens with a wave of rajolas from the burger; the links rise once the tiles have settled into ink. */}
      {(open || mounted) && (
        <div id={menuId} inert={!open} ref={panelRef} data-state={open ? "open" : "closed"} className='mmenu theme-ink fixed inset-0 z-40 flex h-[100dvh] flex-col pt-[var(--header-h)] lg:hidden'>
          <div aria-hidden='true' className='mmenu-wipe' style={{ "--cols": WIPE_COLS, "--rows": rows } as React.CSSProperties}>
            <svg width='0' height='0' className='absolute'><defs dangerouslySetInnerHTML={{ __html: RAJOLA_DEFS }} /></svg>
            {floor(WIPE_COLS, rows).map((t, i) => (
              <span key={i}>
                <svg viewBox='0 0 100 100' preserveAspectRatio='none'><use href={`#${t.id}`} transform={t.rot ? `rotate(${t.rot} 50 50)` : undefined} /></svg>
              </span>
            ))}
          </div>
          <div aria-hidden='true' className='mmenu-grain' style={{ backgroundImage: GRAIN }} />
          <div aria-hidden='true' className='mmenu-veil' />

          <nav aria-label={t("primary")} data-lenis-prevent className='wrap relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain'>
            <ol className='my-auto flex flex-col'>
              {LINKS.map((l, i) => {
                const active = isActive(l.href);
                return (
                  <li key={l.href} className='mmenu-item overflow-hidden border-b border-line last:border-0' style={{ "--i": i } as React.CSSProperties}>
                    <Link href={l.href} aria-current={active ? "page" : undefined} onClick={close} className='mmenu-link flex min-h-11 items-baseline gap-5 py-[clamp(.45rem,1.35dvh,1rem)]'>
                      <span aria-hidden="true" className="t-label t-num text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <span className='block'>
                        <span className={cn("text-[clamp(1.65rem,min(9vw,6dvh),3.5rem)] font-medium leading-none tracking-[-0.045em]", active ? "text-terracota" : "text-hd")}>
                          {t(l.key)}
                          {active && <span aria-hidden='true' className='ml-1 inline-block size-[0.18em] bg-terracota align-baseline' />}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className='mmenu-foot wrap relative space-y-2 border-t border-line py-4'>
            <div className='flex items-center justify-between gap-4'>
              <LocaleSwitch />
            </div>
            <div className='flex items-center justify-between gap-4'>
              <CopyEmail className='t-label' />
              {SITE.social.map((so) => (
                <a key={so.href} href={so.href} target='_blank' rel='noopener noreferrer' className='link-u t-label'>{so.name} ↗</a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
