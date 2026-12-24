import localFont from "next/font/local";

// Self-hosted, subset to Latin. No external requests.
// Archivo (SIL OFL): bold, chunky display grotesk with a width axis (62–125).
export const display = localFont({
  src: "../fonts/Archivo-latin.woff2",
  variable: "--font-archivo",
  weight: "500 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

// Geist (SIL OFL): clean text face.
export const sans = localFont({
  src: "../fonts/Geist-Variable-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});
