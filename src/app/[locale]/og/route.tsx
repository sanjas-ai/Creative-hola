import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { LOGO } from "@/data/logo";

export const dynamic = "force-static";
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

const size = { width: 1200, height: 630 };
const INK = "#15120e", CALC = "#f3eee4", TERRA = "#f0703f";
const PLACE: Record<string, string> = { es: "Palma de Mallorca", en: "Palma de Mallorca", de: "Palma de Mallorca" };
const LINE: Record<string, string> = {
  es: "Diseño web · Desarrollo · SEO · GEO · AEO",
  en: "Web design · Development · SEO · GEO · AEO",
  de: "Webdesign · Entwicklung · SEO · GEO · AEO",
};

// Social share image (served at /og, /en/og and /de/og), in the brand's wide caps:
// logo, the greeting headline ending in the terracotta square, and the Mallorca palette.
export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const greeting = "hola"; // the brand word, in every language
  const dir = path.join(process.cwd(), "src/fonts");
  const [wide, body] = await Promise.all([readFile(path.join(dir, "Archivo-Expanded-ExtraBold.ttf")), readFile(path.join(dir, "Archivo-Medium.ttf"))]);
  const logo = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO.viewBox}"><path fill="${INK}" d="${LOGO.d}"/></svg>`)}`;
  const [vx, vy, vw, vh] = LOGO.viewBox.split(" ").map(Number);
  void vx; void vy;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: CALC, color: INK, padding: "64px 72px 0", fontFamily: "Body" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={300} height={Math.round((300 * vh) / vw)} alt='' />
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24 }}>
            <div style={{ width: 12, height: 12, background: TERRA }} />
            {PLACE[locale] ?? PLACE.es}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Wide", fontSize: 92, lineHeight: 0.98, letterSpacing: -3, textTransform: "uppercase" }}>
          <span>{t("line1")}</span>
          <span style={{ display: "flex", alignItems: "flex-end" }}>
            {greeting}
            <span style={{ width: 24, height: 24, background: TERRA, marginLeft: 10, marginBottom: 12 }} />
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#5a4f40" }}>{LINE[locale] ?? LINE.es}</div>
          <div style={{ display: "flex", height: 22, margin: "0 -72px" }}>
            {["#062a4d", "#3fd0c9", "#1f4a33", "#8fd48a", "#5a1e10", TERRA, INK].map((c) => (
              <div key={c} style={{ flex: 1, background: c }} />
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Wide", data: wide, weight: 800, style: "normal" },
        { name: "Body", data: body, weight: 500, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000" },
    }
  );
}
