"use client";
import * as pageData from "@/data/page-data";
import Image from "next/image";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import NavigationLink from "../../shared/navigation-link";
import { useEffect, useState } from "react";

function StatsFacts() {
  const statsFactData: any = pageData.statsFactData;
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });


  return (
    <section className='relative bg-white overflow-hidden'>
      <div className='relative py-20 md:py-40 z-10'>
        <div className='container'>
          <div className='flex flex-col xl:flex xl:flex-row items-start gap-8'>
            <div className='flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl'>
              <span className='bg-primary py-1.5 px-2.5 text-base font-medium rounded-full'>
                {statsFactData && statsFactData?.number}
              </span>
              <div className='h-px w-16 bg-black/12' />
              <p className='section-bedge py-1.5 px-4 rounded-full'>
                {statsFactData && statsFactData?.name}
              </p>
            </div>
            <div className='flex flex-col gap-11'>
              <div className='flex flex-col gap-5 '>
                <h2 className='max-w-3xl'>{statsFactData?.heading}</h2>
                <p className='max-w-xl text-secondary/70'>
                  {statsFactData?.description}
                </p>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                {statsFactData &&
                  statsFactData?.scoreData?.map((value: any, index: any) => {
                    return (
                      <div
                        ref={ref}
                        key={index}
                        className='flex flex-col gap-5 pt-4 md:pt-11 border-t border-secondary/12'
                      >
                        <h3 className='text-5xl md:text-6xl Xxl:text-7xl font-bold'>
                          {inView ? (
                            <CountUp
                              start={0}
                              end={value.number}
                              duration={3}
                            />
                          ) : (
                            "0"
                          )}
                          {value.numberValue && (
                            <span>{value.numberValue}</span>
                          )}
                          <span>+</span>
                        </h3>
                        <p className='text-base text-secondary/70'>
                          {value.scoreDescp}
                        </p>
                      </div>
                    );
                  })}
              </div>
              <div>
                <NavigationLink
                  navigationTitle='Quien somos'
                  navigationLink='/about'
                  transform={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='absolute -bottom-28 -left-20'>
        <Image
          src={"/images/home/statsfact/sectionbg.png"}
          alt='image'
          height={590}
          width={590}
          className=''
        />
        <Image
          src={"/images/home/statsfact/sectionbgdark.png"}
          alt='image'
          height={590}
          width={590}
          className='hidden'
        />
      </div>
    </section>
  );
}

export default StatsFacts;
