/**
 * Prices (EUR). One place: the prices page, FAQ, structured data and llms.txt read from here.
 * `from: true` shows "desde"/"from" before the price.
 */
type L = { es: string; en: string; de: string };
export type Feature = L & { new?: boolean };
export type Plan = { id: string; price: number; from: boolean; featured?: boolean; name: L; use: L; desc: L; days: L; spec: L; features: Feature[]; extends?: string };
export type Addon = { id: string; price: number; per?: "month"; name: L; desc: L };

export const VAT = 0.21;
export const VAT_NOTE: L = { es: "Precios sin IVA.", en: "Prices exclude VAT.", de: "Preise zzgl. MwSt." };
export const VAT_SHORT: L = { es: "sin IVA", en: "excl. VAT", de: "zzgl. MwSt." };
export const VAT_WITH: L = { es: "con IVA", en: "incl. VAT", de: "inkl. MwSt." };

const base: Feature[] = [
  { es: "Diseño a medida, sin plantillas", en: "Bespoke design, no templates", de: "Individuelles Design, keine Vorlagen" },
  { es: "Adaptada a móvil y muy rápida", en: "Mobile-first and very fast", de: "Für Mobilgeräte optimiert und sehr schnell" },
  { es: "SEO básico y lista para buscadores de IA", en: "Basic SEO, ready for AI search", de: "SEO-Grundlagen, bereit für KI-Suche" },
  { es: "Formulario de contacto y botón de WhatsApp", en: "Contact form and WhatsApp button", de: "Kontaktformular und WhatsApp-Button" },
  { es: "Mapa, redes sociales y páginas legales (RGPD)", en: "Map, social links and legal pages (GDPR)", de: "Karte, Social-Media-Links und Rechtstexte (DSGVO)" },
];
const web: Feature[] = [
  { es: "Sistema de reservas o citas online", en: "Online booking or appointments", de: "Online-Reservierungen oder Terminbuchung" },
  { es: "Formularios a medida: presupuestos, inscripciones", en: "Custom forms: quotes, sign-ups", de: "Individuelle Formulare: Angebote, Anmeldungen" },
  { es: "Blog o sección de noticias", en: "Blog or news section", de: "Blog oder News-Bereich" },
  { es: "Google Business Profile configurado", en: "Google Business Profile set up", de: "Google-Unternehmensprofil eingerichtet" },
];

export const PLANS: Plan[] = [
  {
    id: "essential", price: 590, from: true,
    name: { es: "Esencial", en: "Essential", de: "Essenziell" },
    use: { es: "Tu web profesional para empezar", en: "Your professional website to start", de: "Ihre professionelle Website für den Start" },
    desc: { es: "Una web a medida de hasta 5 páginas para presentar tu negocio y conseguir contactos.", en: "A bespoke website of up to 5 pages to present your business and get enquiries.", de: "Eine individuelle Website mit bis zu 5 Seiten, um Ihr Unternehmen zu präsentieren und Anfragen zu erhalten." },
    days: { es: "Lista en 5 días laborables", en: "Ready in 5 working days", de: "Fertig in 5 Werktagen" },
    spec: { es: "Hasta 5 páginas · lista en 5 días laborables", en: "Up to 5 pages · ready in 5 working days", de: "Bis zu 5 Seiten · fertig in 5 Werktagen" },
    features: base,
  },
  {
    id: "web", price: 790, from: true, featured: true,
    name: { es: "Web", en: "Website", de: "Website" },
    use: { es: "La web completa de tu negocio, con reservas", en: "Your complete business website, with bookings", de: "Ihre komplette Unternehmenswebsite, mit Buchungen" },
    desc: { es: "Más de 5 páginas con reservas online, formularios a medida y blog.", en: "More than 5 pages with online bookings, custom forms and a blog.", de: "Mehr als 5 Seiten mit Online-Buchungen, individuellen Formularen und Blog." },
    days: { es: "Lista en 5 días laborables", en: "Ready in 5 working days", de: "Fertig in 5 Werktagen" },
    spec: { es: "Más de 5 páginas · lista en 5 días laborables", en: "More than 5 pages · ready in 5 working days", de: "Mehr als 5 Seiten · fertig in 5 Werktagen" },
    extends: "essential",
    features: [...base, ...web.map((f) => ({ ...f, new: true }))],
  },
  {
    id: "custom", price: 1390, from: true,
    name: { es: "A medida", en: "Custom", de: "Maßgeschneidert" },
    use: { es: "Tienda online, pagos o funciones a medida", en: "Online shop, payments or custom features", de: "Onlineshop, Zahlungen oder individuelle Funktionen" },
    desc: { es: "Webs con funcionalidades complejas y web apps: tienda, pagos, áreas de cliente, integraciones y automatizaciones.", en: "Websites with complex features and web apps: shop, payments, client areas, integrations and automations.", de: "Websites mit komplexen Funktionen und Web-Apps: Shop, Zahlungen, Kundenbereiche, Integrationen und Automatisierungen." },
    days: { es: "Lista en hasta 10 días laborables", en: "Ready in up to 10 working days", de: "Fertig in bis zu 10 Werktagen" },
    spec: { es: "Sin límite de páginas · hasta 10 días laborables", en: "No page limit · up to 10 working days", de: "Ohne Seitenlimit · bis zu 10 Werktage" },
    extends: "web",
    features: [
      ...base,
      ...web,
      { es: "Tienda online y pagos con tarjeta o Bizum", en: "Online shop and card or Bizum payments", de: "Onlineshop und Zahlung per Karte oder Bizum", new: true },
      { es: "Área de clientes con acceso privado", en: "Private client area with login", de: "Privater Kundenbereich mit Login", new: true },
      { es: "Integraciones (CRM, TPV) y automatizaciones con IA", en: "Integrations (CRM, POS) and AI automations", de: "Integrationen (CRM, Kassensystem) und KI-Automatisierungen", new: true },
      { es: "Animaciones avanzadas", en: "Advanced animation", de: "Anspruchsvolle Animationen", new: true },
    ],
  },
];

export const ADDONS: Addon[] = [
  {
    id: "seo", price: 390,
    name: { es: "SEO avanzado", en: "Advanced SEO", de: "SEO Plus" },
    desc: { es: "Investigación de palabras clave, contenidos, SEO local y GEO/AEO para aparecer en Google y en las respuestas de IA.", en: "Keyword research, content, local SEO and GEO/AEO to show up on Google and in AI answers.", de: "Keyword-Recherche, Inhalte, lokales SEO und GEO/AEO, um bei Google und in KI-Antworten zu erscheinen." },
  },
  {
    id: "care", price: 49, per: "month",
    name: { es: "Hosting y mantenimiento", en: "Hosting and maintenance", de: "Hosting und Wartung" },
    desc: { es: "Alojamiento, copias de seguridad, actualizaciones y pequeños cambios.", en: "Hosting, backups, updates and small changes.", de: "Hosting, Backups, Updates und kleine Änderungen." },
  },
];

export const eur = (n: number, locale: string) =>
  new Intl.NumberFormat(({ en: "en-IE", de: "de-DE" } as Record<string, string>)[locale] ?? "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" } as Intl.NumberFormatOptions).format(n);
