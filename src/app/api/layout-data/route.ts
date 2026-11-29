import { NextResponse } from "next/server";

const MenuData = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "About",
    path: "/about",
    newTab: false,
  },
  {
    id: 3,
    title: "Projects",
    path: "/projects",
    newTab: false,
  },
  {
    id: 4,
    title: "Blog",
    path: "/blog",
    newTab: false,
  },
  {
    id: 5,
    title: "Services",
    path: "/#services",
    newTab: false,
  },
  {
    id: 6,
    title: "Contact",
    path: "/contact",
    newTab: false,
  },
  {
    id: 7,
    title: "Docs",
    path: "/documentation",
    newTab: false,
  },
];

const footerData = {
  name: "Creative Hola",
  tagline: "¿Construimos algo juntos?",
  description:
    "Agencia SEO especializada en Palma de Mallorca. Posicionamiento web para negocios locales.",
  info: [
    {
      icon: "/images/footer/email-arrow.svg",
      link: "hola@creativehola.com",
      href: "mailto:hola@creativehola.com",
      ariaLabel: "Enviar email a Creative Hola",
    },
    {
      icon: "/images/footer/Location.svg",
      link: "Palma de Mallorca, Islas Baleares, España",
      href: "https://maps.app.goo.gl/KMjXcNfMzfaXsXzn6",
      ariaLabel: "Ver ubicación de Creative Hola en Google Maps",
    },
  ],
  links: [
    { name: "Inicio", href: "/", ariaLabel: "Ir a la página de inicio" },
    {
      name: "Sobre Nosotros",
      href: "/about",
      ariaLabel: "Conocer más sobre Creative Hola",
    },
    {
      name: "Servicios SEO",
      href: "/#services",
      ariaLabel: "Ver nuestros servicios de posicionamiento web",
    },
    {
      name: "Proyectos",
      href: "/projects",
      ariaLabel: "Ver portfolio de proyectos SEO en Mallorca",
    },
    {
      name: "Blog SEO",
      href: "/blog",
      ariaLabel: "Leer artículos sobre SEO y marketing digital",
    },
    {
      name: "Contacto",
      href: "/contact",
      ariaLabel: "Contactar con Creative Hola",
    },
    {
      name: "Términos y Condiciones",
      href: "/terms-and-conditions",
      ariaLabel: "Leer términos y condiciones",
    },
    {
      name: "Política de Privacidad",
      href: "/privacy-policy",
      ariaLabel: "Leer política de privacidad",
    },
  ],
  socialLinks: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/creativehola",
      ariaLabel: "Síguenos en Facebook",
      icon: "/images/social/facebook.svg",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/creativehola",
      ariaLabel: "Síguenos en Instagram",
      icon: "/images/social/instagram.svg",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/creativehola",
      ariaLabel: "Conéctate en LinkedIn",
      icon: "/images/social/linkedin.svg",
    },
    {
      name: "Twitter",
      href: "https://x.com/creativehola",
      ariaLabel: "Síguenos en Twitter/X",
      icon: "/images/social/twitter.svg",
    },
  ],
  services: [
    "SEO Local Palma",
    "Posicionamiento Web Mallorca",
    "Auditoría SEO",
    "Consultoría SEO",
    "Link Building",
    "SEO Técnico",
  ],
  copyright: "© Creative Hola 2025. Todos los derechos reservados.",
  legalText: "Agencia de posicionamiento web en Palma de Mallorca",
  keywordFooter:
    "Creative Hola • SEO Palma • Posicionamiento Web Mallorca • Agencia SEO Baleares",
};

export const GET = async () => {
  return NextResponse.json({
    footerData,
    MenuData,
  });
};
