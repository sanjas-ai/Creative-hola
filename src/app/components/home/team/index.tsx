"use client";
import * as pageData from "@/data/page-data";

import Image from "next/image";
import { useEffect, useState } from "react";

const Team = (props: { teamdataNumber: string }) => {
  const { teamdataNumber } = props;
  const teamData: any = pageData.teamData;


  return (
    <section
      className=' py-20 md:py-40'
      aria-labelledby='team-heading'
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
                  {teamdataNumber ? teamdataNumber : teamData?.number}
                </span>
                <div
                  className='h-px w-16 bg-black/12'
                  aria-hidden='true'
                />
                <p className='section-bedge py-1.5 px-4 rounded-full'>
                  El equipo
                </p>
              </div>
              <div className='flex flex-col gap-11'>
                <div className='flex flex-col gap-5'>
                  <h2 id='team-heading' className='max-w-3xl'>
                    Nuestro equipo en Palma
                  </h2>
                  <p className='max-w-2xl text-secondary/70'>
                    Nuestro equipo está comprometido con redefinir experiencias
                    digitales a través de soluciones SEO innovadoras, trabajando
                    desde el corazón de Palma de Mallorca con pasión y cercanía.
                  </p>
                </div>
              </div>
            </header>

            <div className='grid sm:grid-cols-2 xl:grid-cols-4 gap-7'>
              {teamData?.data?.map((data: any, index: any) => {
                return (
                  <article
                    key={index}
                    className='group flex flex-col gap-6'
                    itemScope
                    itemType='https://schema.org/Person'
                  >
                    <div className='relative'>
                      <Image
                        src={data?.image}
                        alt={`${data?.name} - ${data?.position} en SEO Palma`}
                        width={390}
                        height={470}
                        style={{ width: "100%" }}
                        itemProp='image'
                      />
                      <div className='absolute hidden bg-secondary/40 bottom-0 left-0 w-full h-full group-hover:flex items-end justify-end p-8'>
                        <div
                          className='flex gap-3'
                          role='list'
                          aria-label={`Redes sociales de ${data?.name}`}
                        >
                          {data?.socialLinks?.map(
                            (socialdata: any, socialIndex: any) => {
                              return (
                                <a
                                  key={socialIndex}
                                  href={socialdata.link}
                                  target='_blank'
                                  rel='noopener noreferrer'
                                  className='block w-fit bg-white hover:bg-primary p-3 rounded-full transition-colors'
                                  aria-label={`${
                                    socialdata.platform || "Red social"
                                  } de ${data?.name}`}
                                  itemProp='sameAs'
                                >
                                  <Image
                                    src={socialdata.icon}
                                    alt=''
                                    width={20}
                                    height={20}
                                    aria-hidden='true'
                                  />
                                </a>
                              );
                            }
                          )}
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 itemProp='name'>{data?.name}</h3>
                      <span
                        className='text-secondary/70'
                        itemProp='jobTitle'
                      >
                        {data?.position}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
