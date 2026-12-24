import { getLocale, getTranslations } from "next-intl/server";
import { getServices } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import Arrow from "../ui/Arrow";

export default async function Industries({ current }: { current?: string }) {
  const locale = await getLocale();
  const t = await getTranslations("servicePage");
  const sectors = getServices(locale).filter(s => s.project && s.slug !== current);
  if (!sectors.length) return null;
  return (
    <section className="wrap grid-12 gap-y-7 pb-[var(--section)]" aria-labelledby="industries">
      <h2 className="t-label col-span-12 pt-5 md:col-span-3" id="industries">{t("industries")}</h2>
      <ul className="col-span-12 border-b border-line md:col-span-9">
        {sectors.map(s => (
          <li key={s.slug} className="border-t border-line">
            <Link href={`/services/${s.slug}`} className="group flex items-start justify-between gap-5 py-7">
              <div>
                <h3 className="text-2xl font-medium tracking-tight group-hover:text-accent md:text-4xl">{s.name}</h3>
                <p className="mt-3 max-w-[55ch] text-muted">{s.description}</p>
              </div>
              <Arrow direction="up-right" className="mt-2 size-5 shrink-0 text-accent" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
