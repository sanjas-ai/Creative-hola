"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

/** Live time in Palma. Fixed-width tabular digits → no layout shift. */
export default function LocalTime({ withZone = true }: { withZone?: boolean }) {
  const [time, setTime] = useState({ hm: "--:--", zone: "CET" });

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: SITE.timeZone, timeZoneName: "short" });
    const tick = () => {
      const parts = fmt.formatToParts(new Date());
      const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
      const zone = get("timeZoneName");
      setTime({ hm: `${get("hour")}:${get("minute")}`, zone: zone.startsWith("GMT") ? "CET" : zone });
    };
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className='t-num inline-block min-w-[9ch] whitespace-nowrap'>
      <time>{time.hm}</time>
      {withZone && <span> {time.zone}</span>}
    </span>
  );
}
