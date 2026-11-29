// import "swiper/css";
// import Projectswiper from "./projectswiper";

// function Portfolio() {
//     return (
//         <section className="bg-lightgray py-20 md:py-40">
//             <div className="flex flex-col gap-24">
//                 <div className="container">
//                     <div className="flex flex-col gap-24">
//                         <div className="flex flex-col xl:flex xl:flex-row items-start gap-8">
//                             <div className="flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl">
//                                 <span className="bg-primary py-1.5 px-2.5 text-base font-medium rounded-full">02</span>
//                                 <div className="h-px w-16 bg-black/12" />
//                                 <p className="section-bedge py-1.5 px-4 rounded-full">Portfolio</p>
//                             </div>
//                             <div className="flex flex-col gap-11">
//                                 <div className="flex flex-col gap-5 ">
//                                     <h2 className="max-w-3xl">Featured projects</h2>
//                                     <p className="max-w-2xl text-secondary/70">A glimpse into our creativity—exploring innovative designs, successful collaborations, and transformative digital experiences.</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="px-3.5">
//                     <Projectswiper/>
//                 </div>
//             </div>
//         </section>
//     );
// }

// export default Portfolio;

/*********** */

import "swiper/css";
import Projectswiper from "./projectswiper"; // This component will display individual case studies

function Portfolio({ projects }: { projects: any[] }) {
  return (
    <section className='bg-lightgray py-20 md:py-40'>
      <div className='flex flex-col gap-24'>
        <div className='container'>
          <div className='flex flex-col gap-24'>
            <div className='flex flex-col xl:flex xl:flex-row items-start gap-8'>
              <div className='flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl'>
                <span className='bg-primary py-1.5 px-2.5 text-base font-medium rounded-full'>
                  03
                </span>{" "}
                {/* Adjusted number */}
                <div className='h-px w-16 bg-black/12' />
                <p className='section-bedge py-1.5 px-4 rounded-full'>
                  Casos de Éxito SEO
                </p>{" "}
                {/* Changed from Portfolio */}
              </div>
              <div className='flex flex-col gap-11'>
                <div className='flex flex-col gap-5 '>
                  <h2 className='max-w-3xl'>
                    SEO Real: Nuestros Casos de Éxito en Mallorca y Baleares
                  </h2>{" "}
                  {/* New heading */}
                  <p className='max-w-2xl text-secondary/70'>
                    Descubre cómo hemos transformado la visibilidad online de
                    negocios locales en Palma y Baleares. Historias reales de
                    aumento de tráfico, leads y ventas gracias a nuestras
                    estrategias SEO.
                  </p>{" "}
                  {/* New description */}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='px-3.5'>
          <Projectswiper projects={projects} />
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
