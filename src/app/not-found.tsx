// Fallback for requests outside any locale (rare). Localized 404 is in [locale]/not-found.tsx
import "./globals.css";
import { display, sans } from "./fonts";

export default function GlobalNotFound() {
  return (
    <html lang='es' className={`${display.variable} ${sans.variable} theme-mares`}>
      <body className='grid min-h-svh place-items-center p-8'>
        <div className='text-center'>
          <p className='t-display'>404</p>
          <a href='/' className='btn mt-8'>Volver al inicio</a>
        </div>
      </body>
    </html>
  );
}
