"use client";
import * as pageData from "@/data/page-data";
import Image from "next/image";
import StarRating from "../../shared/star-rating";
import { useEffect, useState } from "react";

function Aboutus() {
  const avatarList: any = pageData.avatarList;

  return (
    <section
      className='py-20 md:py-40'
      aria-labelledby='about-heading'
    >
      <div className='container'>
        <div className='flex flex-col 2xl:flex-row gap-10 2xl:gap-28'>
          <header className='flex flex-col gap-5 2xl:gap-7 w-full 2xl:max-w-2xl 2xl:w-full'>
            <div className='flex items-center gap-4 md:gap-8'>
              <span
                className='bg-primary py-1.5 px-2.5 text-base font-medium rounded-full'
                aria-hidden='true'
              >
                04
              </span>
              <div
                className='h-px w-16 bg-secondary/12'
                aria-hidden='true'
              />
              <p className='text-base font-medium text-white bg-secondary py-1.5 px-2 rounded-full'>
                Sobre nosotros
              </p>
            </div>
            <div className='flex flex-col gap-5 2xl:gap-5'>
              <h2
                id='about-heading'
                className='2xl:max-w-3xl text-secondary'
              >
                Por qué elegiros
              </h2>
              <p className='2xl:max-w-sm text-secondary/70'>
                Combinamos creatividad con estrategia para crear experiencias
                digitales únicas que generan impacto. Especialistas en SEO local
                para negocios en Palma de Mallorca, con atención al detalle en
                cada proyecto de posicionamiento web.
              </p>
            </div>
          </header>
          <div className='grid md:grid-cols-3 gap-5 2xl:gap-7'>
            {/* Testimonial Card */}
            <article
              className='relative bg-primary p-4 2xl:p-7 flex flex-col justify-between gap-8 md:gap-0'
              itemScope
              itemType='https://schema.org/Review'
            >
              <div className='relative z-10 flex flex-col gap-2 lg:gap-4'>
                <div aria-label='Valoración: 4 de 5 estrellas'>
                  <StarRating count={5} color='#1F2A2E' />
                </div>
                <p className='' itemProp='reviewBody'>
                  El equipo superó nuestras expectativas con una estrategia SEO
                  que realmente funciona para nuestro negocio en Palma.
                </p>
              </div>
              <div className='relative z-10'>
                <div className='relative border-b border-secondary/12 pb-5'>
                  <h3 className=''>98.6%</h3>
                  <p className='text-base text-secondary/70'>
                    Satisfacción del cliente
                  </p>
                </div>
                <div
                  className='flex items-center gap-2 lg:gap-5 pt-5'
                  itemProp='author'
                  itemScope
                  itemType='https://schema.org/Person'
                >
                  <Image
                    src={"/images/home/aboutusIndex/PaulaAvatar.webp"}
                    alt='Paula Mas Boned - Cliente de Creative Hola'
                    width={64}
                    height={64}
                    className='rounded-full'
                  />
                  <div>
                    <p
                      className='font-medium'
                      itemProp='name'
                    >
                      Paula Mas Boned
                    </p>
                    <p
                      className='text-base text-secondary/70'
                      itemProp='worksFor'
                    >
                      Soqueta Experiences
                    </p>
                  </div>
                </div>
              </div>
              <div className='absolute bottom-0 right-0' aria-hidden='true'>
                <Image
                  src={"/images/home/aboutusIndex/bg-ellipse.svg"}
                  alt=''
                  width={200}
                  height={200}
                />
              </div>
            </article>

            {/* Stats Column */}
            <div className='flex flex-col gap-5 2xl:gap-7'>
              <div className='w-full h-full'>
                <Image
                  src={"/images/home/services/services_2.png"}
                  alt='Servicios de SEO en Palma de Mallorca'
                  width={340}
                  height={215}
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
              <article className='bg-secondary p-5 2xl:p-7 flex flex-col justify-between gap-8'>
                <div>
                  <h3 className='text-white'>12+</h3>
                  <p className='text-base text-white/70'>
                    Proyectos SEO completados con éxito en Mallorca
                  </p>
                </div>
                <div>
                  <ul
                    className='avatar flex flex-row items-center'
                    aria-label='Clientes satisfechos'
                  >
                    {avatarList?.map((items: any, index: any) => (
                      <li key={index} className='-mr-2 z-1 avatar-hover:ml-2'>
                        <Image
                          src={items.image}
                          alt={`Cliente satisfecho ${index + 1}`}
                          width={44}
                          height={44}
                          quality={100}
                          className='rounded-full border-2 border-secondary'
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>

            {/* Local Business Card */}
            <article className='relative overflow-hidden p-5 2xl:p-7 border border-secondary/12 flex flex-col justify-between gap-8 md:gap-0'>
              <div className='relative z-10'>
                <h3>10+</h3>
                <p>Negocios locales en Palma de Mallorca</p>
              </div>
              <div className='flex flex-col gap-4 relative z-10'>
                <div className='text-2xl uppercase font-light text-secondary'>
                  Creative Hola
                </div>
                <p>
                  Nuestra experiencia local nos permite crear estrategias de
                  posicionamiento web personalizadas para negocios en Palma de
                  Mallorca y toda la isla de Mallorca.
                </p>
              </div>
              <div
                className='absolute -top-72 right-0 border border-secondary/12 rounded-full w-[489px] h-[489px]'
                aria-hidden='true'
              />
              <div
                className='absolute -bottom-36 -right-14 border border-secondary/12 rounded-full w-[489px] h-[489px]'
                aria-hidden='true'
              />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Aboutus;
