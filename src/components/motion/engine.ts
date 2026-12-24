import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { gsap, prefersReducedMotion } from "./gsap";
import { setLenis, getLenis } from "./lenis-store";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Declarative motion engine (loaded lazily after hydration).
 * Server components only add data attributes:
 *
 *  data-reveal            fade + rise when entering the viewport
 *  data-reveal="stagger"  same, for direct children one after another
 *  data-split             headline split into masked lines (split lazily, on approach)
 *  data-scrub-words       words darken as you scroll through
 *  data-clip              image wrapper unmasks + inner [data-clip-img] settles
 *  data-parallax="0.2"    vertical drift while scrolling
 *  data-magnetic          element follows the pointer a little
 *  data-hscroll           desktop: pinned horizontal track ([data-hscroll-track])
 */

export function startSmoothScroll() {
  if (prefersReducedMotion() || getLenis()) return () => {};
  const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: { offset: -72 } });
  setLenis(lenis);
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
    setLenis(null);
  };
}

export function animatePage(): () => void {
  const root = document.documentElement;
  const cleanups: (() => void)[] = [];
  if (!location.hash) getLenis()?.scrollTo(0, { immediate: true, force: true });

  // Create the context first so late callbacks (onEnter) can register into it
  const ctx = gsap.context(() => {});
  ctx.add(() => {
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      const stagger = el.dataset.reveal === "stagger";
      const targets = stagger ? Array.from(el.children) : el;
      if (stagger) gsap.set(el, { opacity: 1 });
      gsap.fromTo(
        targets,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: stagger ? 0.08 : 0,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    });

    // Split only when the headline approaches the viewport (keeps startup cheap)
    gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom+=10%",
        once: true,
        onEnter: () => ctx.add(() => {
          gsap.set(el, { opacity: 1 });
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            aria: "none",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 115,
                duration: 1.25,
                stagger: 0.09,
                delay: Number(el.dataset.delay ?? 0),
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              });
            },
          });
        }),
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom+=20%",
        once: true,
        onEnter: () => ctx.add(() => {
          const split = SplitText.create(el, { type: "words", aria: "none" });
          // From a grey that still passes WCAG AA for large text (≥ 3:1)
          gsap.fromTo(
            split.words,
            { color: "#8a847a" },
            {
              color: "#121210",
              ease: "none",
              stagger: 0.12,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: 0.6 },
            }
          );
        }),
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
      const img = el.querySelector("[data-clip-img]");
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      tl.set(el, { opacity: 1 }).fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" }
      );
      if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.25);
    });

    // Tile walls assemble when scrolled into view (random order, rotate + scale in)
    gsap.utils.toArray<HTMLElement>("[data-tiles]").forEach((field) => {
      const tiles = Array.from(field.children).filter((n) => (n as HTMLElement).getClientRects().length > 0);
      if (!tiles.length) return;
      gsap.fromTo(
        tiles,
        { opacity: 0, scale: 0.3, rotate: -90 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: { each: 0.025, from: "random" },
          scrollTrigger: { trigger: field, start: "top 92%", once: true },
          onComplete: () => gsap.set(tiles, { clearProps: "transform" }),
        }
      );
      // hidden (mobile-only) tiles still need to be visible if the viewport grows
      const offscreen = Array.from(field.children).filter((n) => !tiles.includes(n));
      if (offscreen.length) gsap.set(offscreen, { opacity: 1 });
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const amount = Number(el.dataset.parallax || 0.15);
      gsap.fromTo(
        el,
        { yPercent: -amount * 50 },
        {
          yPercent: amount * 50,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-hscroll]").forEach((section) => {
        const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
        if (!track) return;
        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            // transform-based pinning: no position:fixed toggles → zero CLS
            pinType: "transform",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      });
    });
  });

  // Hover a tile → it turns a quarter (delegated: one listener for every tile)
  if (window.matchMedia("(pointer: fine)").matches) {
    const turn = (e: PointerEvent) => {
      const tile = (e.target as Element | null)?.closest?.(".tile");
      // ignore moves between parts of the same tile
      if (!tile || (e.relatedTarget instanceof Node && tile.contains(e.relatedTarget))) return;
      const g = tile.querySelector<SVGGElement>(":scope > g");
      if (!g) return;
      const r = Number(g.dataset.r || 0) + 90;
      g.dataset.r = String(r);
      g.style.setProperty("--r", `${r}deg`);
    };
    document.addEventListener("pointerover", turn);
    cleanups.push(() => document.removeEventListener("pointerover", turn));
  }

  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const strength = Number(el.dataset.magnetic || 0.35);
      const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => { xTo(0); yTo(0); };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        gsap.set(el, { clearProps: "transform" });
      });
    });
  }

  root.classList.add("motion-ready");
  requestAnimationFrame(() => ScrollTrigger.refresh());

  return () => {
    cleanups.forEach((fn) => fn());
    ctx.revert();
  };
}
