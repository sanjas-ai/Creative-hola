"use client";

import { useEffect, useId, useRef, useState } from "react";
import { track } from "@/components/analytics/Analytics";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/data/site";
import Arrow from "../ui/Arrow";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "success" | "error";
const TOTAL = 3;
type Choice = { key: string; id: string; name: string; type: number };

/**
 * Three short steps instead of one long form: what you need → when → who you are.
 * All steps stay in the DOM (only the current one is shown) so one submit sends everything.
 * Each step is validated before moving on; errors are announced and focus moves to the step heading.
 */
export default function ContactForm({ choices }: { choices: Choice[] }) {
  const t = useTranslations("contact.form");
  const types = t.raw("types") as string[];
  const timings = t.raw("timings") as string[];
  const budgets = t.raw("budgets") as string[];
  const steps = t.raw("steps") as string[];
  const [status, setStatus] = useState<Status>("idle");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [review, setReview] = useState<FormData>();
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const headRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const [plan, setPlan] = useState("");

  // Only accept known catalogue entries. Leave visitor-written text intact.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const choice = choices.find(c => params.get(c.key) === c.id);
    const form = formRef.current;
    if (!choice || !form) return;
    if (choice.key === "plan") setPlan(choice.name);
    const field = form.querySelectorAll<HTMLInputElement>("input[name=type]")[choice.type];
    if (field) field.checked = true;
    const msg = form.querySelector<HTMLTextAreaElement>("textarea[name=message]");
    if (msg && !msg.value) {
      msg.value = choice.key === "plan" ? t("planNote", { plan: choice.name }) :
        t(choice.key === "project" ? "projectNote" : "serviceNote", { name: choice.name });
    }
  }, [choices, t]);

  function validate(n: number) {
    const form = formRef.current!;
    const box = form.querySelector<HTMLElement>(`[data-step="${n}"]`)!;
    if (n === 1 && !form.querySelector("input[name=type]:checked")) return t("chooseOne");
    if (n === 2 && !form.querySelector("input[name=timing]:checked")) return t("chooseOne");
    for (const el of box.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]")) {
      if (!el.value.trim() || !el.checkValidity()) {
        el.focus();
        return el.name === "email" && el.value.trim() ? t("invalidEmail") : t("missing", { field: t(el.name) });
      }
    }
    return "";
  }

  function go(n: number) {
    setError("");
    if (n === TOTAL) setReview(new FormData(formRef.current!));
    setStatus("idle");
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
    if (status === "sending") return;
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
    <h2 ref={(el) => { headRefs.current[n - 1] = el; }} tabIndex={-1} className='t-h3 text-hd outline-none scroll-mt-[calc(var(--header-h)+2rem)]'>{steps[n - 1]}</h2>
  );

  if (status === "success") {
    return (
      <div role="status" className="border-t border-line pt-8">
        <span aria-hidden="true" className="mb-6 grid size-12 place-items-center rounded-full bg-ink text-2xl text-mares">✓</span>
        <p className="t-h3 max-w-[30ch] text-hd">{t("success")}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className='space-y-8' onInput={() => setError("")} noValidate>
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
                <input type='checkbox' name='type' value={type} className='peer sr-only' />
                <span className={chip}>{type}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={`${id}-message`} className='t-label'>{t("message")} <span aria-hidden='true'>*</span></label>
          <textarea id={`${id}-message`} name='message' required maxLength={4000} rows={4} placeholder={t("messagePlaceholder")} className={cn(field, "resize-y")} />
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
                <input type='radio' name='timing' value={v} className='peer sr-only' />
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
        {review && (
          <section className="space-y-3 border-y border-line py-5" aria-label={t("review")}>
            <div className="flex items-center justify-between gap-4">
              <h3 className="t-label font-semibold">{t("review")}</h3>
              <button type="button" className="link-u min-h-11" disabled={status === "sending"} onClick={() => go(1)}>
                {t("edit")}
              </button>
            </div>
            <p className="font-semibold">{review.getAll("type").join(" · ")}</p>
            <p className="max-h-40 overflow-auto whitespace-pre-wrap [overflow-wrap:anywhere]">{String(review.get("message"))}</p>
            <p className="text-sm text-muted">{t("timing")} · {String(review.get("timing"))}</p>
            {review.get("budget") && <p className="text-sm text-muted">{t("budget")} · {String(review.get("budget"))}</p>}
          </section>
        )}
        <div className='grid gap-12 md:grid-cols-2'>
          <div>
            <label htmlFor={`${id}-name`} className='t-label'>{t("name")} <span aria-hidden='true'>*</span></label>
            <input id={`${id}-name`} name='name' required maxLength={120} autoComplete='name' className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className='t-label'>{t("email")} <span aria-hidden='true'>*</span></label>
            <input id={`${id}-email`} name='email' type='email' required maxLength={200} pattern=".+@.+[.].+" autoComplete='email' inputMode='email' className={field} />
          </div>
        </div>
        <p className='max-w-[40ch] text-sm text-muted'>
          {t.rich("privacy", { link: (chunks) => <Link href='/privacy-policy' prefetch={false} className='underline underline-offset-4'>{chunks}</Link> })}
        </p>
      </div>

      {/* Navigation */}
      <div className='flex flex-wrap items-center gap-3'>
        {step > 1 && (
          <button type='button' disabled={status === "sending"} onClick={() => go(step - 1)} className='btn'>{t("back")}</button>
        )}
        {step < TOTAL ? (
          <button key='next' type='button' onClick={next} className='btn btn-solid'>{t("next")} <Arrow className='btn-arrow size-4' /></button>
        ) : (
          <button key='send' type='submit' disabled={status === "sending"} className='btn btn-solid disabled:opacity-60'>
            {status === "sending" ? (
              <><span aria-hidden="true" className="size-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin" />{t("sending")}</>
            ) : (
              <>{t("submit")} <Arrow className="btn-arrow size-4" /></>
            )}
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
