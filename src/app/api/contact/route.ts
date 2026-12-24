import { NextResponse } from "next/server";
import { SITE } from "@/data/site";

/*
 * Contact form → email, through Resend (https://resend.com), from our own server.
 * The inbox address never reaches the browser.
 *
 * .env
 *   RESEND_API_KEY=re_...                                   required
 *   CONTACT_TO=creativehola@gmail.com                        optional (default: SITE.formEmail)
 *   CONTACT_FROM="Creative Hola <hola@creativehola.com>"     optional, once the domain is verified in Resend.
 *     Until then Resend's test sender is used, which can only deliver to the email of your Resend account
 *     (sign up with creativehola@gmail.com and it works straight away). With a verified domain the
 *     client also gets an automatic confirmation.
 */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clip = (v: unknown, n = 4000) => (typeof v === "string" ? v.trim().slice(0, n) : "");

const REPLY: Record<string, { subject: string; body: (name: string) => string }> = {
  es: { subject: "Hemos recibido tu mensaje · Creative Hola", body: (n) => `Hola ${n},<br><br>Gracias por escribirnos. Hemos recibido tu mensaje y te respondemos en menos de 24 horas.<br><br>Si prefieres hablar antes, reserva 30 minutos gratis: <a href="${SITE.cal.url}">${SITE.cal.url}</a><br><br>San · Creative Hola` },
  en: { subject: "We’ve received your message · Creative Hola", body: (n) => `Hi ${n},<br><br>Thanks for getting in touch. We’ve received your message and will reply within 24 hours.<br><br>If you’d rather talk sooner, book a free 30-minute call: <a href="${SITE.cal.url}">${SITE.cal.url}</a><br><br>San · Creative Hola` },
  de: { subject: "Wir haben Ihre Nachricht erhalten · Creative Hola", body: (n) => `Hallo ${n},<br><br>vielen Dank für Ihre Nachricht. Wir haben sie erhalten und antworten innerhalb von 24 Stunden.<br><br>Wenn Sie lieber vorher sprechen möchten, buchen Sie 30 Minuten kostenlos: <a href="${SITE.cal.url}">${SITE.cal.url}</a><br><br>San · Creative Hola` },
};

async function send(key: string, payload: object) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });

  const body = await req.json().catch(() => null);
  if (!body || body._honey) return NextResponse.json({ ok: true }); // bots get a quiet "ok"

  const name = clip(body.name, 120);
  const email = clip(body.email, 200);
  const locale = ["es", "en", "de"].includes(body.locale) ? body.locale : "es";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });

  const rows: [string, string][] = [
    ["Nombre", name],
    ["Email", email],
    ["Necesita", clip(body.need, 300)],
    ["Paquete", clip(body.plan, 60) || "—"],
    ["Plazo", clip(body.timing, 120)],
    ["Presupuesto", clip(body.budget, 120) || "—"],
    ["Idioma", locale.toUpperCase()],
    ["Mensaje", clip(body.message)],
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#15120e"><h2 style="margin:0 0 16px">Nuevo proyecto: ${esc(name)}</h2><table cellpadding="8" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="background:#f3eee4;font-weight:bold;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table></div>`;

  const from = process.env.CONTACT_FROM || "Creative Hola <onboarding@resend.dev>";
  const to = process.env.CONTACT_TO || SITE.formEmail;

  try {
    await send(key, { from, to: [to], reply_to: email, subject: `Nuevo proyecto: ${name}`, html, text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") });
  } catch (e) {
    console.error("[contact]", e);
    return NextResponse.json({ ok: false, error: "send-failed" }, { status: 502 });
  }

  // Auto-reply to the client, only from our own verified domain
  if (process.env.CONTACT_FROM) {
    const r = REPLY[locale];
    send(key, { from, to: [email], reply_to: SITE.email, subject: r.subject, html: `<div style="font-family:Arial,sans-serif;color:#15120e;line-height:1.6">${r.body(esc(name))}</div>` }).catch((e) => console.error("[contact:reply]", e));
  }
  return NextResponse.json({ ok: true });
}
