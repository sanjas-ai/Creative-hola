import { SITE } from "./site";

/**
 * Owner details required by Spanish law (LSSI-CE art. 10).
 * ⚠️ Fill these in before going live — empty fields are not shown.
 */
export const OWNER = {
  holder: "", // Full legal name or company name
  taxId: "", // NIF / CIF
  address: "", // Registered address
};

type Section = { h: string; p: string[] };
const ANALYTICS = Boolean(process.env.NEXT_PUBLIC_UMAMI_ID);

const LBL = { es: ["Titular", "Domicilio"], en: ["Owner", "Address"], de: ["Inhaber", "Anschrift"] } as const;
const ownerLines = (lang: "es" | "en" | "de") =>
  [
    OWNER.holder && `${LBL[lang][0]}: ${OWNER.holder}`,
    OWNER.taxId && `NIF/CIF: ${OWNER.taxId}`,
    OWNER.address && `${LBL[lang][1]}: ${OWNER.address}`,
    `Email: ${SITE.email}`,
  ].filter(Boolean) as string[];

export const LEGAL_UPDATED = "2026-12-01";

export const privacy: Record<"es" | "en" | "de", Section[]> = {
  es: [
    { h: "Responsable del tratamiento", p: [`${SITE.name}, estudio creativo con sede en ${SITE.city} (España).`, ...ownerLines("es")] },
    { h: "Qué datos recogemos", p: ["Solo los datos que nos envías voluntariamente a través del formulario de contacto o por email: nombre, dirección de email, tipo de proyecto y el contenido de tu mensaje."] },
    { h: "Para qué los usamos", p: ["Para responder a tu consulta y, si lo deseas, preparar un presupuesto. No enviamos comunicaciones comerciales sin tu consentimiento ni elaboramos perfiles."] },
    { h: "Base legal", p: ["Tu consentimiento al enviarnos el formulario y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD)."] },
    { h: "Encargados del tratamiento", p: ["El formulario se envía desde nuestro servidor mediante Resend (resend.com), un servicio de envío de email que entrega el mensaje en nuestro correo. La web se aloja en un proveedor de hosting que puede tratar datos técnicos de conexión (como la dirección IP) por motivos de seguridad."] },
    { h: "Cuánto tiempo los conservamos", p: ["Mientras dure la relación o la conversación y, después, el tiempo necesario para cumplir obligaciones legales."] },
    { h: "Tus derechos", p: [`Puedes acceder, rectificar, suprimir, oponerte, limitar el tratamiento o solicitar la portabilidad de tus datos escribiendo a ${SITE.email}. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`] },
    { h: "Cookies y analítica", p: ["Esta web no utiliza cookies de analítica ni de publicidad. Solo pueden usarse elementos técnicos imprescindibles para su funcionamiento.", ...(ANALYTICS ? ["Para saber cuántas personas visitan la web usamos Umami, una analítica sin cookies que no guarda datos personales ni te sigue entre webs."] : [])] },
  ],
  en: [
    { h: "Data controller", p: [`${SITE.name}, creative studio based in ${SITE.city} (Spain).`, ...ownerLines("en")] },
    { h: "What data we collect", p: ["Only the data you voluntarily send us through the contact form or by email: name, email address, project type and the content of your message."] },
    { h: "How we use it", p: ["To answer your enquiry and, if you wish, prepare a quote. We don’t send marketing messages without your consent and we don’t build profiles."] },
    { h: "Legal basis", p: ["Your consent when you send the form, and pre-contractual steps taken at your request (GDPR art. 6.1.a and 6.1.b)."] },
    { h: "Processors", p: ["The form is sent from our server through Resend (resend.com), an email delivery service that delivers the message to our inbox. The website is hosted by a hosting provider that may process technical connection data (such as IP addresses) for security reasons."] },
    { h: "How long we keep it", p: ["For as long as the relationship or conversation lasts and, afterwards, for the time required to meet legal obligations."] },
    { h: "Your rights", p: [`You can access, rectify, erase, object to, restrict or port your data by writing to ${SITE.email}. You can also complain to the Spanish Data Protection Agency (aepd.es).`] },
    { h: "Cookies and analytics", p: ["This website does not use analytics or advertising cookies. Only strictly necessary technical elements may be used.", ...(ANALYTICS ? ["To count visits we use Umami, cookieless analytics that stores no personal data and does not track you across websites."] : [])] },
  ],
  de: [
    { h: "Verantwortlicher", p: [`${SITE.name}, Kreativstudio mit Sitz in ${SITE.city} (Spanien).`, ...ownerLines("de")] },
    { h: "Welche Daten wir erheben", p: ["Nur die Daten, die Sie uns freiwillig über das Kontaktformular oder per E-Mail senden: Name, E-Mail-Adresse, Art des Projekts und den Inhalt Ihrer Nachricht."] },
    { h: "Wofür wir sie verwenden", p: ["Um Ihre Anfrage zu beantworten und, wenn Sie möchten, ein Angebot zu erstellen. Wir senden keine Werbung ohne Ihre Einwilligung und erstellen keine Profile."] },
    { h: "Rechtsgrundlage", p: ["Ihre Einwilligung beim Absenden des Formulars und die Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. a und b DSGVO)."] },
    { h: "Auftragsverarbeiter", p: ["Das Formular wird von unserem Server über Resend (resend.com) versendet, einen E-Mail-Versanddienst, der die Nachricht an unser Postfach zustellt. Die Website wird bei einem Hosting-Anbieter betrieben, der aus Sicherheitsgründen technische Verbindungsdaten (etwa die IP-Adresse) verarbeiten kann."] },
    { h: "Speicherdauer", p: ["So lange die Geschäftsbeziehung oder Korrespondenz besteht und danach so lange, wie gesetzliche Pflichten es verlangen."] },
    { h: "Ihre Rechte", p: [`Sie können Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen sowie Widerspruch einlegen, indem Sie an ${SITE.email} schreiben. Außerdem können Sie sich bei der spanischen Datenschutzbehörde (aepd.es) beschweren.`] },
    { h: "Cookies und Analyse", p: ["Diese Website verwendet keine Analyse- oder Werbe-Cookies. Es können nur technisch notwendige Elemente eingesetzt werden.", ...(ANALYTICS ? ["Um Besuche zu zählen, nutzen wir Umami, eine cookielose Analyse, die keine personenbezogenen Daten speichert und Sie nicht über Websites hinweg verfolgt."] : [])] },
  ],
};

export const terms: Record<"es" | "en" | "de", Section[]> = {
  es: [
    { h: "Datos identificativos", p: [`En cumplimiento de la Ley 34/2002 (LSSI-CE), te informamos de que este sitio web pertenece a ${SITE.name}.`, ...ownerLines("es")] },
    { h: "Objeto", p: ["Este sitio presenta los servicios de diseño web, desarrollo, SEO, GEO y AEO del estudio y permite contactar con nosotros."] },
    { h: "Propiedad intelectual", p: ["Los textos, diseños, código y elementos gráficos de este sitio pertenecen a sus respectivos titulares. Las marcas y proyectos de clientes se muestran con fines de portfolio."] },
    { h: "Responsabilidad", p: ["Trabajamos para que la información sea correcta y esté actualizada, pero no podemos garantizar la ausencia total de errores. No nos responsabilizamos del contenido de sitios externos enlazados."] },
    { h: "Ley aplicable", p: ["Este aviso se rige por la legislación española."] },
  ],
  en: [
    { h: "Owner details", p: [`In accordance with Spanish Law 34/2002 (LSSI-CE), this website belongs to ${SITE.name}.`, ...ownerLines("en")] },
    { h: "Purpose", p: ["This website presents the studio’s web design, development, SEO, GEO and AEO services and lets you get in touch."] },
    { h: "Intellectual property", p: ["The texts, designs, code and graphics on this website belong to their respective owners. Client brands and projects are shown for portfolio purposes."] },
    { h: "Liability", p: ["We work to keep the information correct and up to date, but we cannot guarantee it is completely error-free. We are not responsible for the content of linked external websites."] },
    { h: "Governing law", p: ["This notice is governed by Spanish law."] },
  ],
  de: [
    { h: "Angaben zum Anbieter", p: [`Gemäß dem spanischen Gesetz 34/2002 (LSSI-CE) gehört diese Website ${SITE.name}.`, ...ownerLines("de")] },
    { h: "Zweck", p: ["Diese Website stellt die Leistungen des Studios in Webdesign, Entwicklung, SEO, GEO und AEO vor und ermöglicht die Kontaktaufnahme."] },
    { h: "Urheberrecht", p: ["Texte, Designs, Code und Grafiken dieser Website gehören ihren jeweiligen Inhabern. Marken und Projekte von Kunden werden als Referenzen gezeigt."] },
    { h: "Haftung", p: ["Wir bemühen uns um korrekte und aktuelle Informationen, können aber keine völlige Fehlerfreiheit garantieren. Für Inhalte verlinkter externer Websites übernehmen wir keine Verantwortung."] },
    { h: "Anwendbares Recht", p: ["Es gilt spanisches Recht."] },
  ],
};
