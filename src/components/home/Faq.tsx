import { getTranslations } from "next-intl/server";
import Label from "../ui/Label";
import JsonLd from "../ui/JsonLd";
import SplitTarget from "@/components/ui/SplitTarget";

type Item = { q: string; a: string };

/**
 * Native <details> sharing one `name`: only one answer is open at a time (exclusive accordion),
 * zero JS, and every answer stays in the HTML for Google and AI crawlers.
 * The visible Q&A and the FAQPage schema come from the same source, so they always match.
 */
export default async function Faq() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as Item[];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };

  return (
    <section className='section-y wrap border-t border-line' aria-labelledby='faq-title'>
      <JsonLd data={schema} />
      <div className='grid-12 gap-y-8'>
        <div className='col-span-12 md:col-span-3 md:pt-3'><Label>{t("label")}</Label></div>
        <div className='col-span-12 md:col-span-9'>
          <SplitTarget as='h2' id='faq-title' className='t-h2' data-split='' text={t("title")} />
          <div className='mt-12 border-b border-line'>
            {items.map((item, i) => (
              <details key={item.q} name='faq' open={i === 0} className='faq group border-t border-line'>
                <summary className='flex items-start justify-between gap-6 py-6'>
                  <h3 className='font-display text-[clamp(1.2rem,1.9vw,1.7rem)] font-bold leading-tight tracking-tight'>{item.q}</h3>
                  <span aria-hidden='true' className='relative mt-2 block size-4 shrink-0'>
                    <span className='absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current' />
                    <span className='absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-current transition-transform duration-500 group-open:scale-y-0' />
                  </span>
                </summary>
                <p className='max-w-[62ch] pb-7 text-[1.0625rem] text-muted'>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
