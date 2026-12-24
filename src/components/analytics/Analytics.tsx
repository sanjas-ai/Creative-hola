import Script from "next/script";

/**
 * Cookieless, privacy-friendly analytics (Umami). Off until NEXT_PUBLIC_UMAMI_ID is set.
 * Events are declared in the markup with data-umami-event (no extra JS):
 *   plan-click (plan), book-call (place), form-sent (plan)
 */
export const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_ID;
const SRC = process.env.NEXT_PUBLIC_UMAMI_SRC || "https://cloud.umami.is/script.js";

export default function Analytics() {
  if (!UMAMI_ID) return null;
  return <Script src={SRC} data-website-id={UMAMI_ID} data-do-not-track='true' strategy='lazyOnload' />;
}

/** Fire an event from code (e.g. after an async form submit). Safe when analytics is off. */
export function track(name: string, data?: Record<string, string>) {
  try {
    (window as unknown as { umami?: { track: (n: string, d?: object) => void } }).umami?.track(name, data);
  } catch { /* ignore */ }
}
