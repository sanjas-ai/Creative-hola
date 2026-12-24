"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { SITE } from "@/data/site";
import CalButton from "./CalButton";
import { cn } from "@/lib/utils";

/**
 * Floating booking widget (bottom-right): the founder's photo + "Book 30 min".
 * Our own button in the site's style; it opens the same Cal.com popup, and the
 * Cal.com script only loads on hover/click. It appears after the hero and steps
 * aside wherever a booking button is already on screen ([data-booking]).
 */
export default function FloatingBooking() {
  const t = useTranslations("founder");
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let past = false;
    const visible = new Set<Element>();
    const update = () => setShow(past && visible.size === 0);
    const onScroll = () => { past = window.scrollY > window.innerHeight * 0.8; update(); };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); }
      update();
    });
    document.querySelectorAll("[data-booking], footer").forEach((el) => io.observe(el));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [pathname]);

  return (
    <div className={cn("booking-float", show && "is-on")} aria-hidden={!show}>
      <CalButton className='booking-btn' tabIndex={show ? 0 : -1} aria-label={`${t("book")} · ${SITE.founder.name}`}>
        <Image src={SITE.founder.image} alt='' width={36} height={36} className='size-9 shrink-0 object-cover' />
        <span className='flex flex-col leading-tight'>
          <span className='font-display text-[0.95rem] font-bold'>{t("bookShort")}</span>
          <span className='t-label hidden opacity-70 sm:block'>30 min · {SITE.founder.name.split(" ")[0]}</span>
        </span>
      </CalButton>
    </div>
  );
}
