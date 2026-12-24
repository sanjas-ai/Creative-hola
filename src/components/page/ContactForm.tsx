"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PLANS } from "@/data/pricing";
import { track } from "@/components/analytics/Analytics";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/data/site";
import Arrow from "../ui/Arrow";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "success" | "error";
const TOTAL = 3;

/**
 * Three short steps instead of one long form: what you need → when → who you are.
 * All steps stay in the DOM (only the current one is shown) so one submit sends everything.
 * Each step is validated before moving on; errors are announced and focus moves to the step heading.
 */
export default function ContactForm() {
  const t = useTranslations("contact.form");
  const types = t.raw("types") as string[];
  const timings = t.raw("timings") as string[];
  const budgets = t.raw("budgets") as string[];
  const steps = t.raw("steps") as string[];
  const [status, setStatus] = useState<Status>("idle");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const headRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const [plan, setPlan] = useState("");

  // Coming from a price row (/contacto?plan=web): pick "a new website" and pre-write the message
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("plan");
    const p = PLANS.find((x) => x.id === id);
    const form = formRef.current;
    if (!p || !form) return;
    const lang = (["en", "de"].includes(document.documentElement.lang) ? document.documentElement.lang : "es") as "es" | "en" | "de";
    setPlan(p.name[lang]);
    const first = form.querySelector<HTMLInputElement>("input[name=type]");
    if (first) first.checked = true;
    const msg = form.querySelector<HTMLTextAreaElement>("textarea[name=message]");
    if (msg && !msg.value) msg.value = t("planNote", { plan: p.name[lang] }) + " ";
  }, [t]);

  function validate(n: number) {
    const form = formRef.current!;
    const box = form.querySelector<HTMLElement>(`[data-step="${n}"]`)!;
    if (n === 1 && !form.querySelector("input[name=type]:checked")) return t("chooseOne");
    if (n === 2 && !form.querySelector("input[name=timing]:checked")) return t("chooseOne");
    for (const el of box.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]")) {
      if (!el.checkValidity()) {
        el.focus();
        return el.validationMessage || t("required");
      }
    }
    return "";
  }

  function go(n: number) {
    setError("");
    setStep(n);
    requestAnimationFrame(() => headRefs.current[n - 1]?.focus());
  }

  function next() {
    const msg = validate(step);
    if (msg) return setError(msg);
    go(step + 1);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < TOTAL) return next(); // Enter on steps 1–2 moves forward
    const msg = validate(step);
    if (msg) return setError(msg);
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // bot
    setError("");
    setStatus("sending");
    try {
      // Our own endpoint (Resend). Never hang: give up after 12 s and show the fallback.
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          need: data.getAll("type").join(", "),
          message: data.get("message"),
          timing: data.get("timing"),
          budget: data.get("budget") || "",
          plan,
          locale: document.documentElement.lang,
        }),
      });
      const json = await res.json().catch(() => ({}));
      const ok = res.ok && json.ok === true;
      setStatus(ok ? "success" : "error");
      if (ok) track("form-sent", { plan: plan || "none" });
      if (ok) { form.reset(); setStep(1); }
    } catch {
      setStatus("error");
    }
  }

  const field = "peer w-full border-0 border-b-2 border-line bg-transparent px-0 pb-3 pt-2 font-display text-xl font-semibold outline-none transition-colors placeholder:font-sans placeholder:font-normal placeholder:text-muted focus:border-ink";
  const chip = "block border-2 border-line px-4 py-2.5 font-display text-[0.95rem] font-semibold transition-colors duration-300 hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-mares peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2";
  const head = (n: number) => (
    <h2 ref={(el) => { headRefs.current[n - 1] = el; }} tabIndex={-1} className='t-h3 text-hd outline-none'>{steps[n - 1]}</h2>
  );

  if (status === "success") {
    return <p role='status' className='t-h3 max-w-[30ch] text-hd'>{t("success")}</p>;
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className='space-y-10' noValidate>
      <input type='text' name='_honey' tabIndex={-1} autoComplete='off' className='hidden' aria-hidden='true' />

      {/* Progress */}
      <div>
        <div className='flex gap-1.5' aria-hidden='true'>
          {Array.from({ length: TOTAL }, (_, i) => (
            <span key={i} className={cn("h-1 flex-1 transition-colors duration-500", i < step ? "bg-hd" : "bg-line")} />
          ))}
        </div>
        <p className='t-label mt-3 text-muted' aria-live='polite'>{t("stepOf", { n: step, total: TOTAL })}</p>
      </div>

      {/* 1 · What you need */}
      <div data-step='1' hidden={step !== 1} className='space-y-10'>
        {head(1)}
        <fieldset>
          <legend className='t-label'>{t("type")} <span aria-hidden='true'>*</span></legend>
          <div className='mt-4 flex flex-wrap gap-2'>
            {types.map((type) => (
              <label key={type} className='cursor-pointer'>
                <input type='checkbox' name='type' value={type} className='peer sr-only' onChange={() => setError("")} />
                <span className={chip}>{type}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={`${id}-message`} className='t-label'>{t("message")} <span aria-hidden='true'>*</span></label>
          <textarea id={`${id}-message`} name='message' required rows={4} placeholder={t("messagePlaceholder")} className={cn(field, "resize-y")} />
        </div>
      </div>

      {/* 2 · When */}
      <div data-step='2' hidden={step !== 2} className='space-y-10'>
        {head(2)}
        <fieldset>
          <legend className='t-label'>{t("timing")} <span aria-hidden='true'>*</span></legend>
          <div className='mt-4 flex flex-wrap gap-2'>
            {timings.map((v) => (
              <label key={v} className='cursor-pointer'>
                <input type='radio' name='timing' value={v} className='peer sr-only' onChange={() => setError("")} />
                <span className={chip}>{v}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className='t-label'>{t("budget")}</legend>
          <div className='mt-4 flex flex-wrap gap-2'>
            {budgets.map((v) => (
              <label key={v} className='cursor-pointer'>
                <input type='radio' name='budget' value={v} className='peer sr-only' />
                <span className={chip}>{v}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* 3 · Who you are */}
      <div data-step='3' hidden={step !== 3} className='space-y-10'>
        {head(3)}
        <div className='grid gap-12 md:grid-cols-2'>
          <div>
            <label htmlFor={`${id}-name`} className='t-label'>{t("name")} <span aria-hidden='true'>*</span></label>
            <input id={`${id}-name`} name='name' required autoComplete='name' className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className='t-label'>{t("email")} <span aria-hidden='true'>*</span></label>
            <input id={`${id}-email`} name='email' type='email' required autoComplete='email' inputMode='email' className={field} />
          </div>
        </div>
        <p className='max-w-[40ch] text-sm text-muted'>
          {t.rich("privacy", { link: (chunks) => <Link href='/privacy-policy' prefetch={false} className='underline underline-offset-4'>{chunks}</Link> })}
        </p>
      </div>

      {/* Navigation */}
      <div className='flex flex-wrap items-center gap-3'>
        {step > 1 && (
          <button type='button' onClick={() => go(step - 1)} className='btn'>{t("back")}</button>
        )}
        {step < TOTAL ? (
          <button type='button' onClick={next} className='btn btn-solid'>{t("next")} <Arrow className='btn-arrow size-4' /></button>
        ) : (
          <button type='submit' disabled={status === "sending"} className='btn btn-solid disabled:opacity-60'>
            {status === "sending" ? t("sending") : t("submit")} <Arrow className='btn-arrow size-4' />
          </button>
        )}
      </div>

      <p role='alert' className={cn("min-h-[1.5em] text-[1.0625rem]", (error || status === "error") && "text-[#b42318]")}>
        {error}
        {status === "error" && t("error", { email: SITE.email })}
      </p>
    </form>
  );
}
