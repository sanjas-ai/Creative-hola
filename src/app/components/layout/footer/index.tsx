// import Image from "next/image"
// import { useEffect, useState } from "react";

// const Footer = () => {
//     const [footerData, setFooterData] = useState<any>(null);
//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const res = await fetch('/api/layout-data')
//                 if (!res.ok) throw new Error('Failed to fetch')
//                 const data = await res.json()
//                 setFooterData(data?.footerData)
//             } catch (error) {
//                 console.error('Error fetching services:', error)
//             }
//         }
//         fetchData()
//     }, [])

//     return (
//         <footer>
//             <div className="bg-secondary py-10 md:py-20 xl:py-40">
//                 <div className="container">
//                     <div className="flex flex-col xl:flex-row gap-10 xl:gap-0">

//                         <div className="flex flex-col gap-10 xl:max-w-2xl w-full">
//                             {footerData?.tagline &&
//                                 <h2 className="text-white xl:max-w-xl">{footerData?.tagline}</h2>
//                             }
//                             <div className='flex flex-col gap-2'>
//                                 {footerData && footerData?.info?.map((value: any, index: any) => {
//                                     return (
//                                         <div key={index}>
//                                             <a href={value.href} className='flex gap-4'>
//                                                 <Image src={value.icon} alt="icon" width={24} height={24} />
//                                                 <span className='text-white hover:text-primary text-lg'>{value.link}</span>
//                                             </a>
//                                         </div>
//                                     )
//                                 })}
//                             </div>
//                         </div>

//                         <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 w-full gap-10 md:gap-0">
//                             <ul className='flex flex-col gap-1.5'>
//                                 {footerData && footerData?.links?.map((value: any, index: any) => {
//                                     return (
//                                         <li key={index}>
//                                             <a href={value.href} className='text-lg text-white hover:text-primary'>{value.name}</a>
//                                         </li>
//                                     )
//                                 })}
//                             </ul>

//                             <ul className='flex flex-col gap-1.5'>
//                                 {footerData && footerData?.socialLinks?.map((value: any, index: any) => {
//                                     return (
//                                         <li key={index}>
//                                             <a href={value.href} className='text-lg text-white hover:text-primary'>{value.name}</a>
//                                         </li>
//                                     )
//                                 })}
//                             </ul>

//                             <div className='flex md:justify-end xl:col-span-2'>
//                                 <p className='text-white/70 text-base max-w-96'>{footerData && footerData?.copyright}</p>
//                             </div>
//                         </div>

//                     </div>
//                 </div>
//             </div>
//         </footer>
//     )
// }

// export default Footer

// "use client";
// import Image from "next/image";
// import { useEffect, useState } from "react";

// const Footer = () => {
//   const [footerData, setFooterData] = useState<any>(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch("/api/layout-data");
//         if (!res.ok) throw new Error("Failed to fetch");
//         const data = await res.json();
//         setFooterData(data?.footerData);
//         setTimeout(() => setIsVisible(true), 100);
//       } catch (error) {
//         console.error("Error fetching footer data:", error);
//       }
//     };
//     fetchData();
//   }, []);

//   if (!footerData) return null;

//   return (
//     <footer className='relative bg-white text-black'>
//       {/* Subtle accent glow */}
//       <div className='absolute inset-0 pointer-events-none overflow-hidden'>
//         <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-[120px]' />
//       </div>

//       <div className='relative max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-32 lg:py-40'>
//         {/* Main CTA Section */}
//         <div
//           className={`mb-32 transition-all duration-1000 ease-out ${
//             isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
//           }`}
//         >
//           <div className='max-w-[900px]'>
//             <div className='inline-flex items-center gap-3 mb-8 text-sm text-black/40 tracking-[0.2em] uppercase'>
//               <div className='w-12 h-[1px] bg-primary' />
//               <span>Let's Work</span>
//             </div>

//             <h2 className='text-[clamp(2.5rem,8vw,7rem)] leading-[0.95] font-light tracking-tight mb-12 text-black'>
//               {footerData.tagline}
//             </h2>

//             <div className='space-y-4 text-[clamp(1.125rem,2vw,1.5rem)]'>
//               {footerData.info?.map((item: any, index: number) => (
//                 <a
//                   key={index}
//                   href={item.href}
//                   target={item.href.startsWith("http") ? "_blank" : undefined}
//                   rel={
//                     item.href.startsWith("http")
//                       ? "noopener noreferrer"
//                       : undefined
//                   }
//                   className='group flex items-center gap-4 text-black/50 hover:text-black transition-colors duration-300 w-fit'
//                 >
//                   <Image
//                     src={item.icon}
//                     alt=''
//                     width={20}
//                     height={20}
//                     className='opacity-80 group-hover:opacity-100 transition-opacity'
//                   />
//                   <span className='font-light'>{item.link}</span>
//                   <svg
//                     className='w-4 h-4 text-secondary transition-all duration-300 ease-out'
//                     width='13'
//                     height='12'
//                     viewBox='0 0 13 12'
//                     fill='rgb(var(--color-button-text))'
//                     xmlns='http://www.w3.org/2000/svg'
//                   >
//                     <path d='M7.42514 12C7.42574 10.7242 7.67208 9.49975 8.22756 8.34162C8.546 7.67794 8.9753 7.09327 9.54399 6.61238C9.56562 6.5941 9.59386 6.5829 9.61909 6.56845C9.61218 6.55607 9.60497 6.54369 9.59806 6.5313H0L0 5.47695H9.6239C7.96829 3.99597 7.49994 2.08747 7.40831 0C7.60299 0 7.77513 0 7.94727 0C8.1194 0 8.28524 0 8.45948 0C8.4751 0.262998 8.48081 0.51656 8.50634 0.768059C8.60668 1.74663 8.84792 2.68629 9.34601 3.5487C10.0478 4.76403 11.117 5.39764 12.5359 5.46693C12.6903 5.47459 12.8453 5.46958 13 5.47076V6.52953C12.9003 6.52953 12.8005 6.52717 12.7008 6.52894C11.1789 6.5543 10.0328 7.20383 9.30636 8.52472C8.71093 9.60737 8.4724 10.7773 8.4742 12H7.42514Z' />
//                   </svg>
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Divider */}
//         <div className='w-full h-[1px] bg-black/10 mb-16' />

//         {/* Bottom Grid */}
//         <div
//           className={`grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 transition-all duration-1000 delay-200 ease-out ${
//             isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
//           }`}
//         >
//           {/* Brand */}
//           <div className='md:col-span-4'>
//             <div className='text-3xl font-light uppercase mb-6 tracking-wider text-black'>
//               {footerData.name}
//             </div>
//             {footerData.legalText && (
//               <p className='text-black/50 text-sm leading-relaxed max-w-xs font-light'>
//                 {footerData.legalText}
//               </p>
//             )}
//           </div>

//           {/* Navigation */}
//           <nav className='md:col-span-3'>
//             <h3 className='text-xs uppercase tracking-[0.2em] text-black/40 mb-6 font-medium'>
//               Menu
//             </h3>
//             <ul className='space-y-3'>
//               {footerData.links?.slice(0, 6).map((link: any, index: number) => (
//                 <li key={index}>
//                   <a
//                     href={link.href}
//                     className='text-black/60 hover:text-black text-base font-light transition-colors duration-200 inline-block'
//                   >
//                     {link.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           {/* Social */}
//           <nav className='md:col-span-2'>
//             <h3 className='text-xs uppercase tracking-[0.2em] text-black/40 mb-6 font-medium'>
//               Social
//             </h3>
//             <ul className='space-y-3'>
//               {footerData.socialLinks?.map((social: any, index: number) => (
//                 <li key={index}>
//                   <a
//                     href={social.href}
//                     target='_blank'
//                     rel='noopener noreferrer'
//                     className='text-black/60 hover:text-black text-base font-light transition-colors duration-200 inline-block'
//                   >
//                     {social.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           {/* Services or Legal */}
//           <div className='md:col-span-3'>
//             <h3 className='text-xs uppercase tracking-[0.2em] text-black/40 mb-6 font-medium'>
//               {footerData.services ? "Servicios" : "Legal"}
//             </h3>
//             <ul className='space-y-3'>
//               {footerData.services
//                 ? footerData.services
//                     .slice(0, 6)
//                     .map((service: string, index: number) => (
//                       <li
//                         key={index}
//                         className='text-black/60 text-sm font-light'
//                       >
//                         {service}
//                       </li>
//                     ))
//                 : footerData.links?.slice(6).map((link: any, index: number) => (
//                     <li key={index}>
//                       <a
//                         href={link.href}
//                         className='text-black/60 hover:text-black text-base font-light transition-colors duration-200 inline-block'
//                       >
//                         {link.name}
//                       </a>
//                     </li>
//                   ))}
//             </ul>
//           </div>
//         </div>

//         {/* Copyright */}
//         <div
//           className={`mt-20 pt-8 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-6 transition-all duration-1000 delay-300 ease-out ${
//             isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
//           }`}
//         >
//           <p className='text-black/40 text-sm font-light'>
//             {footerData.copyright}
//           </p>

//           {footerData.keywordFooter && (
//             <p className='text-black/30 text-xs font-light'>
//               {footerData.keywordFooter}
//             </p>
//           )}
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

/***********fast */
import { Icon } from "@iconify/react";

// Static data optimized for Palma de Mallorca SEO agency
const FOOTER_DATA = {
  name: "CREATIVE HOLA",
  tagline: "Impulsamos tu presencia digital en Mallorca",
  copyright: `© ${new Date().getFullYear()} Creative Hola. Todos los derechos reservados.`,
  keywordFooter: "SEO Palma de Mallorca • Posicionamiento Web • Desarrollo web",
  info: [
    {
      href: "tel:+34971123456",
      icon: "mdi-light:phone",
      link: "+34 971 123 456",
    },
    {
      href: "mailto:hola@creativehola.com",
      icon: "mdi-light:email",
      link: "hola@creativehola.com",
    },
    {
      href: "https://maps.google.com/?q=Palma+de+Mallorca",
      icon: "mdi-light:map-marker",
      link: "Palma de Mallorca, Islas Baleares",
    },
  ],
  links: [
    { href: "/", name: "Inicio" },
    { href: "/#services", name: "Servicios SEO" },
    { href: "/about", name: "Sobre Nosotros" },
    { href: "/projects", name: "Casos de Éxito" },
    { href: "/blog", name: "Blog SEO" },
    { href: "/contact", name: "Contacto" },
  ],
  socialLinks: [
    { href: "https://linkedin.com/company/seo-palma", name: "LinkedIn" },
    { href: "https://twitter.com/seo_palma", name: "Twitter" },
    { href: "https://instagram.com/seo.palma", name: "Instagram" },
  ],
  services: [
    "SEO Local Palma",
    "Posicionamiento Web",
    "Auditoría SEO",
    "Content Marketing",
    "SEO Ecommerce",
    "Google Business Profile",
  ],
};

// Optimized SVG Arrow Component
const ArrowIcon = ({ className = "" }) => (
  <svg
    className={`w-4 h-4 transition-all duration-300 ease-out ${className}`}
    width='13'
    height='12'
    viewBox='0 0 13 12'
    fill='currentColor'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path d='M7.42514 12C7.42574 10.7242 7.67208 9.49975 8.22756 8.34162C8.546 7.67794 8.9753 7.09327 9.54399 6.61238C9.56562 6.5941 9.59386 6.5829 9.61909 6.56845C9.61218 6.55607 9.60497 6.54369 9.59806 6.5313H0L0 5.47695H9.6239C7.96829 3.99597 7.49994 2.08747 7.40831 0C7.60299 0 7.77513 0 7.94727 0C8.1194 0 8.28524 0 8.45948 0C8.4751 0.262998 8.48081 0.51656 8.50634 0.768059C8.60668 1.74663 8.84792 2.68629 9.34601 3.5487C10.0478 4.76403 11.117 5.39764 12.5359 5.46693C12.6903 5.47459 12.8453 5.46958 13 5.47076V6.52953C12.9003 6.52953 12.8005 6.52717 12.7008 6.52894C11.1789 6.5543 10.0328 7.20383 9.30636 8.52472C8.71093 9.60737 8.4724 10.7773 8.4742 12H7.42514Z' />
  </svg>
);

const Footer = () => {
  return (
    <footer
      role='contentinfo'
      className='bg-secondary text-white relative overflow-hidden'
    >
      {/* Noise overlay */}
      <div
        className='absolute inset-0 pointer-events-none opacity-[0.03] z-0'
        style={{
          backgroundImage: "url(/bkg-noise.webp)",
          backgroundRepeat: "repeat",
          backgroundSize: "auto",
        }}
      />

      {/* Structured data for local business */}
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "SEO Agencia Palma de Mallorca",
            description:
              "Agencia especializada en SEO y posicionamiento web en Palma de Mallorca",
            url: "https://seopalma.com",
            telephone: "+34-971-123-456",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Palma de Mallorca",
              addressRegion: "Islas Baleares",
              addressCountry: "ES",
            },
            areaServed: "Palma de Mallorca, Islas Baleares",
            serviceType: "SEO Services",
          }),
        }}
      />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10'>
        {/* CTA Section */}
        <section aria-labelledby='contact-heading' className='mb-16'>
          <div className='max-w-3xl'>
            <div className='flex items-center gap-3 mb-6 text-sm text-white/70 uppercase tracking-wide'>
              <div className='w-8 h-0.5 bg-primary' />
              <span>Trabajemos Juntos</span>
            </div>

            <h2
              id='contact-heading'
              className='text-4xl lg:text-6xl font-light tracking-tight mb-8 text-white'
            >
              {FOOTER_DATA.tagline}
            </h2>

            <div className='space-y-4 text-lg'>
              {FOOTER_DATA.info.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className='group flex items-center gap-4 text-white/70 hover:text-primary transition-colors duration-300 w-fit'
                >
                  <Icon
                    icon={item.icon}
                    width='20'
                    height='20'
                    className='opacity-70 group-hover:opacity-100 transition-opacity'
                  />
                  <span className='font-light'>{item.link}</span>
                  <ArrowIcon className='text-white/50 group-hover:text-primary group-hover:translate-x-1' />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <hr className='border-white/20 mb-12' />

        {/* Navigation Grid */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-8'>
          {/* Brand Section */}
          <div className='md:col-span-4'>
            <h2 className='text-2xl font-light uppercase mb-4 tracking-wide text-white'>
              {FOOTER_DATA.name}
            </h2>
            <p className='text-white/70 text-sm leading-relaxed max-w-xs font-light'>
              Agencia líder en SEO y marketing digital en Palma de Mallorca.
              Especialistas en posicionamiento web local.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label='Navegación principal' className='md:col-span-3'>
            <h3 className='text-xs uppercase tracking-wider text-white/60 mb-4 font-medium'>
              Menú
            </h3>
            <ul className='space-y-2'>
              {FOOTER_DATA.links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className='text-white/70 hover:text-primary text-sm font-light transition-colors'
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <nav aria-label='Enlaces sociales' className='md:col-span-2'>
            <h3 className='text-xs uppercase tracking-wider text-white/60 mb-4 font-medium'>
              Social
            </h3>
            <ul className='space-y-2'>
              {FOOTER_DATA.socialLinks.map((social, index) => (
                <li key={index}>
                  <a
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-white/70 hover:text-primary text-sm font-light transition-colors'
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className='md:col-span-3'>
            <h3 className='text-xs uppercase tracking-wider text-white/60 mb-4 font-medium'>
              Servicios SEO
            </h3>
            <ul className='space-y-2'>
              {FOOTER_DATA.services.map((service, index) => (
                <li key={index} className='text-white/70 text-sm font-light'>
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className='mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4'>
          <p className='text-white/60 text-sm font-light text-center md:text-left'>
            {FOOTER_DATA.copyright}
          </p>
          <p className='text-white/50 text-xs font-light text-center md:text-right'>
            {FOOTER_DATA.keywordFooter}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
