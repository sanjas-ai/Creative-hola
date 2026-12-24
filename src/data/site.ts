export const SITE = {
  name: "Creative Hola",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.creativehola.com").replace(/\/$/, ""),
  email: "hola@creativehola.com",
  // Inbox that receives the contact form (sent by /api/contact through Resend; override with CONTACT_TO)
  formEmail: "creativehola@gmail.com",
  city: "Palma de Mallorca",
  region: "Islas Baleares",
  country: "ES",
  timeZone: "Europe/Madrid",
  mapsUrl: "https://maps.app.goo.gl/KMjXcNfMzfaXsXzn6",
  founder: { name: "San Ben Elalia", image: "/images/people/founder.jpeg" },
  // Free 30-minute consultation (opens as a Cal.com popup; the URL is the no-JS fallback)
  cal: { link: "creative-hola/consultoria-30min", url: "https://cal.com/creative-hola/consultoria-30min" },
  // Fill in to show social links in the footer and in structured data
  social: [{ name: "Instagram", href: "https://www.instagram.com/creativehola/" }] as { name: string; href: string }[],
};
