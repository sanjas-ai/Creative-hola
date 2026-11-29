"use client";
import * as pageData from "@/data/page-data";
import Image from "next/image";
import StarRating from "../../shared/star-rating";
import { useEffect, useState } from "react";

function Testimonial() {
  const testimonialData: any = pageData.testimonialData;

  return (
    <section
      className='bg-lightgray py-20 md:py-40'
      aria-labelledby='testimonials-heading'
    >
      <div className='flex flex-col gap-24'>
        <div className='container'>
          <div className='flex flex-col gap-14 xl:gap-24'>
            <header className='flex flex-col xl:flex xl:flex-row items-start gap-8'>
              <div className='flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl'>
                <span
                  className='bg-primary py-1.5 px-2.5 text-base font-medium rounded-full'
                  aria-hidden='true'
                >
                  05
                </span>
                <div
                  className='h-px w-16 bg-black/12'
                  aria-hidden='true'
                />
                <p className='section-bedge py-1.5 px-4 rounded-full'>
                  Testimonios
                </p>
              </div>
              <div className='flex flex-col gap-11'>
                <div className='flex flex-col gap-5'>
                  <h2 id='testimonials-heading' className='max-w-3xl'>
                    Historias de triunfar en Mallorca
                  </h2>
                  <p className='max-w-2xl text-secondary/70'>
                    Experiencias reales de negocios locales, descubre cómo
                    nuestras soluciones SEO y Desarrollo web han transformado
                    marcas y elevado negocios en Palma de Mallorca y toda la
                    isla.
                  </p>
                </div>
              </div>
            </header>
            <div className='grid md:grid-cols-2 xl:grid-cols-4 gap-7'>
              <article
                className='bg-primary p-4 lg:p-7 flex flex-col gap-32'
                itemScope
                itemType='https://schema.org/Review'
              >
                <div className='flex flex-col gap-6'>
                  <p className='text-base text-secondary/70'>
                    {testimonialData?.data_1?.preTitle}
                  </p>
                  <h3 className='' itemProp='reviewBody'>
                    {testimonialData?.data_1?.title}
                  </h3>
                </div>
                <div
                  className='flex items-center gap-4'
                  itemProp='author'
                  itemScope
                  itemType='https://schema.org/Person'
                >
                  <Image
                    src={"/images/testimonial/testimonial_1.png"}
                    alt={`${testimonialData?.data_1?.author} - Cliente de SEO Palma`}
                    width={60}
                    height={60}
                    className='rounded-full'
                  />
                  <div>
                    <p className='' itemProp='name'>
                      {testimonialData?.data_1?.author}
                    </p>
                    <p
                      className='text-secondary/70 text-base font-normal'
                      itemProp='worksFor'
                    >
                      {testimonialData?.data_1?.company}
                    </p>
                  </div>
                </div>
              </article>

              <article
                className='xl:col-span-2 bg-secondary p-4 lg:p-7 flex flex-col justify-between gap-14'
                itemScope
                itemType='https://schema.org/Review'
              >
                <div className='flex flex-col gap-6'>
                  <p className='text-base text-white/70'>
                    {testimonialData?.data_2?.preTitle}
                  </p>
                  <h3 className='text-white' itemProp='reviewBody'>
                    {testimonialData?.data_2?.title}
                  </h3>
                  <div
                    className='flex items-center gap-2.5'
                    itemProp='reviewRating'
                    itemScope
                    itemType='https://schema.org/Rating'
                  >
                    <div aria-label='Valoración: 4.5 de 5 estrellas'>
                      <StarRating count={4.5} color='#FFFFFF' />
                    </div>
                    <span
                      className='text-base text-white'
                      itemProp='ratingValue'
                    >
                      4.5
                    </span>
                    <meta itemProp='bestRating' content='5' />
                  </div>
                </div>
                <div className='flex items-center justify-between'>
                  <div
                    className='flex items-center gap-4'
                    itemProp='author'
                    itemScope
                    itemType='https://schema.org/Person'
                  >
                    <Image
                      src={"/images/testimonial/testimonial_2.png"}
                      alt={`${testimonialData?.data_2?.author} - Cliente de SEO Palma`}
                      width={60}
                      height={60}
                      className='rounded-full'
                    />
                    <div>
                      <p className='text-white' itemProp='name'>
                        {testimonialData?.data_2?.author}
                      </p>
                      <p
                        className='text-white/70 text-base font-normal'
                        itemProp='worksFor'
                      >
                        {testimonialData?.data_2?.company}
                      </p>
                    </div>
                  </div>
                  <div aria-hidden='true'>
                    <Image
                      src={"/images/testimonial/comma_vector.svg"}
                      alt=''
                      width={45}
                      height={45}
                    />
                  </div>
                </div>
              </article>

              <article
                className='bg-white p-4 lg:p-7 flex flex-col justify-between gap-32'
                itemScope
                itemType='https://schema.org/Review'
              >
                <div className='flex flex-col gap-6'>
                  <p className='text-base text-secondary/70'>
                    {testimonialData?.data_3?.preTitle}
                  </p>
                  <h3 itemProp='reviewBody'>
                    {testimonialData?.data_3?.title}
                  </h3>
                </div>
                <div
                  className='flex items-center gap-4'
                  itemProp='author'
                  itemScope
                  itemType='https://schema.org/Person'
                >
                  <Image
                    src={"/images/testimonial/testimonial_3.png"}
                    alt={`${testimonialData?.data_3?.author} - Cliente de SEO Palma`}
                    width={60}
                    height={60}
                    className='rounded-full'
                  />
                  <div>
                    <p itemProp='name'>{testimonialData?.data_3?.author}</p>
                    <p
                      className='text-secondary/70 text-base font-normal'
                      itemProp='worksFor'
                    >
                      {testimonialData?.data_3?.company}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
