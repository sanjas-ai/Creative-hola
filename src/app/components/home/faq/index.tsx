"use client";
import * as pageData from "@/data/page-data";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordian";

function Faq() {
  const faqData: any = pageData.faqData;


  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (faqData?.data ?? []).map((item: any) => ({
      "@type": "Question",
      name: item.faq_que,
      acceptedAnswer: { "@type": "Answer", text: item.faq_ans },
    })),
  };

  return (
    <section
      className='bg-white py-20 md:py-40'
      aria-labelledby='faq-heading'
    >
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className='flex flex-col gap-24'>
        <div className='container'>
          <div className='flex flex-col gap-20'>
            <div className='flex flex-col gap-14 xl:gap-24'>
              <header className='flex flex-col xl:flex xl:flex-row items-start gap-8'>
                <div className='flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl'>
                  <span
                    className='bg-primary py-1.5 px-2.5 text-base font-medium rounded-full'
                    aria-hidden='true'
                  >
                    08
                  </span>
                  <div
                    className='h-px w-16 bg-black/12'
                    aria-hidden='true'
                  />
                  <p className='section-bedge py-1.5 px-4 rounded-full'>
                    Preguntas frecuentes
                  </p>
                </div>
                <div className='flex flex-col gap-11'>
                  <div className='flex flex-col gap-5'>
                    <h2 id='faq-heading' className='max-w-3xl'>
                      Preguntas frecuentes sobre SEO en Palma de Mallorca
                    </h2>
                    <p className='max-w-2xl text-secondary/70'>
                      Resolvemos tus dudas sobre posicionamiento web en
                      Mallorca. Descubre cómo nuestras soluciones SEO
                      personalizadas pueden ayudar a tu negocio local a destacar
                      en Google y atraer más clientes en Palma.
                    </p>
                  </div>
                </div>
              </header>

              <div className='flex flex-col items-end'>
                <Accordion
                  type='single'
                  collapsible
                  className='flex flex-col 2xl:max-w-5xl w-full'
                  aria-label='Preguntas frecuentes sobre servicios SEO'
                >
                  {faqData?.data?.map((item: any, index: number) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                    >
                      <AccordionTrigger>
                        <h4 className='text-left'>
                          {item.faq_que}
                        </h4>
                      </AccordionTrigger>
                      <AccordionContent
                      >
                        <p
                          className='text-secondary/70'
                        >
                          {item.faq_ans}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
