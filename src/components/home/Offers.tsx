import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ADDONS, PLANS, VAT_NOTE, eur } from "@/data/pricing";
import Arrow from "../ui/Arrow";

export default async function Offers() {
  const language = await getLocale();
  const locale = language === "en" || language === "de" ? language : "es";
  const t = await getTranslations("offers");
  return (
    <section className="wrap section-y" aria-labelledby="offer-title">
      <div className="grid-12 items-end gap-y-6">
        <h2 id="offer-title" className="col-span-12 max-w-[18ch] text-[clamp(2.2rem,4.8vw,5rem)] font-medium leading-none tracking-[-0.055em] md:col-span-8">{t("title")}</h2>
        <Link href="/pricing" className="studio-action col-span-12 justify-self-start md:col-span-4 md:justify-self-end">
          {t("compare")} <Arrow direction="up-right" />
        </Link>
      </div>
      <ul className="mt-12 border-b border-line">
        {PLANS.map(plan => (
          <li key={plan.id} className="border-t border-line">
            <Link href={`/contact?plan=${plan.id}`} data-umami-event="plan-click" data-umami-event-plan={plan.id}
              className="group grid-12 items-center gap-y-3 py-7 md:py-10">
              <h3 className="col-span-12 text-2xl font-medium leading-tight tracking-tight group-hover:text-accent md:col-span-5 lg:text-3xl">{t(plan.id)}</h3>
              <p className="col-span-12 max-w-[46ch] text-muted md:col-span-4">{plan.desc[locale]}</p>
              <span className="col-span-12 flex items-center justify-between gap-4 font-medium md:col-span-3 md:justify-end">
                {plan.from && t("start")} {eur(plan.price, locale)} <Arrow direction="up-right" className="size-5 text-accent" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap justify-between gap-4 text-sm text-muted">
        <p>{t("extras")} · {ADDONS.map(a => a.name[locale] + " " + eur(a.price, locale) + (a.per ? " " + t("month") : "")).join(" · ")}</p>
        <p>{VAT_NOTE[locale]}</p>
      </div>
    </section>
  );
}
