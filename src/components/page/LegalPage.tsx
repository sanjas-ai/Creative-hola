import { getFormatter, getTranslations } from "next-intl/server";
import { LEGAL_UPDATED } from "@/data/legal";
import IntroWords from "../ui/IntroWords";

export default async function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string[] }[] }) {
  const t = await getTranslations("legal");
  const format = await getFormatter();
  return (
    <article className='wrap grid-12 pb-[var(--section)] pt-[calc(var(--header-h)+clamp(4rem,10vw,8rem))]'>
      <header className='col-span-12 md:col-span-10'>
        <h1 className='font-display text-[clamp(1.5rem,7.3vw,7.5rem)] font-bold leading-none tracking-[-0.045em]'><IntroWords text={title} delay={0.05} /></h1>
        <p className='t-label mt-8 text-muted'>{t("updated")}: <time dateTime={LEGAL_UPDATED}>{format.dateTime(new Date(LEGAL_UPDATED), { dateStyle: "long" })}</time></p>
      </header>
      <div className='col-span-12 mt-16 space-y-12 md:col-span-7 md:col-start-4'>
        {sections.map((s) => (
          <section key={s.h} className='rule pt-8'>
            <h2 className='t-h3'>{s.h}</h2>
            <div className='mt-4 space-y-3 text-[1.0625rem] text-muted'>
              {s.p.map((line) => <p key={line}>{line}</p>)}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
