import { SITE } from "@/data/site";
import { absoluteUrl, localePath } from "@/lib/seo";
import { getPosts, getProjects, getServices } from "@/lib/content";
import { ADDONS, PLANS } from "@/data/pricing";
import es from "@/messages/es.json";

export const dynamic = "force-static";

/** llms.txt — a plain-text map of the site for AI assistants (GEO) */
export async function GET() {
  const [projects, posts, serviceList] = await Promise.all([getProjects("es"), getPosts("es"), getServices("es")]);
  const services = serviceList.map((s) => `- [${s.name}](${absoluteUrl(localePath("es", `/services/${s.slug}`))}) ([EN](${absoluteUrl(localePath("en", `/services/${s.slug}`))}) · [DE](${absoluteUrl(localePath("de", `/services/${s.slug}`))})): ${s.description}`).join("\n");
  const faq = es.faq.items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");

  const body = `# ${SITE.name}

> ${es.meta.description}

${SITE.name} is a creative studio in ${SITE.city}, ${SITE.region} (Spain). Contact: ${SITE.email}. Languages: Spanish, English, German.

## Services
${services}

## Prices (EUR, excl. VAT) · [details](${absoluteUrl(localePath("es", "/pricing"))})
${[...PLANS.map((p) => `- ${p.name.en}: from €${p.price}. ${p.desc.en} ${p.days.en}.`), ...ADDONS.map((a) => `- ${a.name.en}: €${a.price}${a.per === "month" ? "/month" : " one-off"}. ${a.desc.en}`)].join("\n")}

## Payment terms
- 50% when the first design is presented (within 5 working days of the first meeting), 50% on approval of the final design, before delivery and launch. The website and domain belong to the client.

## Founder
- San Ben Elalia, web developer with 10 years of experience (React, Next.js, GSAP, AWS, AI automations). Book a free 30-min call: https://cal.com/creative-hola/consultoria-30min

## Pages
- [Inicio](${absoluteUrl("/")}) · [Home (EN)](${absoluteUrl(localePath("en", "/"))}) · [Startseite (DE)](${absoluteUrl(localePath("de", "/"))})
- [Servicios](${absoluteUrl(localePath("es", "/services"))})
- [Proyectos](${absoluteUrl(localePath("es", "/projects"))})
- [Estudio](${absoluteUrl(localePath("es", "/about"))})
- [Diario](${absoluteUrl(localePath("es", "/blog"))})
- [Contacto](${absoluteUrl(localePath("es", "/contact"))})

## Case studies
${projects.map((p) => `- [${p.title}](${absoluteUrl(localePath("es", `/projects/${p.slug}`))}): ${p.description}`).join("\n")}

## Articles
${posts.map((p) => `- [${p.title}](${absoluteUrl(localePath("es", `/blog/${p.slug}`))}): ${p.description}`).join("\n")}

## FAQ
${faq}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
