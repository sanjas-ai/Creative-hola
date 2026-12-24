"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import NextLink from "next/link";
import { getPathname, usePathname } from "@/i18n/navigation";
import { matchInternal, routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

// Each link is labelled in its own language
const SWITCH: Record<string, string> = { es: "Ver la web en español", en: "View the site in English", de: "Website auf Deutsch ansehen" };

export default function LocaleSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const path = usePathname();
  // Prerendering can expose a concrete internal path instead of its route template.
  const match = matchInternal(path);
  const pathname = match?.pathname ?? path;
  const routeParams = useParams();
  const params = { ...match?.params, ...routeParams };
  const t = useTranslations("nav");

  // Same language as the main nav: "/" separators and the link-u underline.
  // The current language stays underlined (like the active page); the other is muted.
  return (
    <nav aria-label={t("language")} className={cn("t-label flex items-center gap-2", className)}>
      {routing.locales.map((l, i) => (
        <span key={l} className='flex items-center gap-2'>
          {i > 0 && <span aria-hidden='true' className='text-muted'>/</span>}
          {l === locale ? (
            <span aria-current='true' className='link-u font-semibold text-hd [background-size:100%_2px]'>{l.toUpperCase()}</span>
          ) : (
            <NextLink
              // Direct localized URL ("/proyectos/x" or "/en/projects/x"), no redirect hop
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              href={getPathname({ locale: l, href: { pathname, params } as any })}
              hrefLang={l}
              lang={l}
              aria-label={SWITCH[l]}
              className='link-u text-muted transition-colors hover:text-hd'
            >
              {l.toUpperCase()}
            </NextLink>
          )}
        </span>
      ))}
    </nav>
  );
}
