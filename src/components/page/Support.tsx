import { getLocale, getTranslations } from "next-intl/server";
import { getServices } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import Arrow from "../ui/Arrow";

export default async function Support() {
  const t = await getTranslations("servicesPage");
  const services = getServices(await getLocale()).filter(s => s.advisory);
  return (
    <section aria-labelledby="support" className="wrap pb-[var(--section)]">
      <div className="grid-12 items-end gap-y-5">
        <h2 id="support" className="col-span-12 max-w-[20ch] text-[clamp(2rem,4vw,4.5rem)] leading-[1.05] font-medium tracking-tight md:col-span-7">{t("support")}</h2>
        <p className="col-span-12 max-w-[45ch] text-muted md:col-span-5">{t("terms")}</p>
      </div>
      <ul className="mt-12 grid gap-8 md:grid-cols-3">
        {services.map(s => (
          <li key={s.slug} className="flex flex-col items-start border-t border-line pt-5">
            <h3 className="w-full text-2xl font-medium tracking-tight md:max-lg:text-xl">
              <Link href={`/services/${s.slug}`} className="link-u flex items-baseline justify-between gap-2">{s.name} <Arrow className="size-4 shrink-0 text-accent" direction="up-right" /></Link>
            </h3>
            <p className="mt-4 mb-6 max-w-[40ch] text-muted">{s.description}</p>
            <Link href={`/contact?service=${s.slug}`} className="studio-action mt-auto" aria-label={t("ask") + " · " + s.name}>
              {t("ask")} <Arrow className="size-4" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
