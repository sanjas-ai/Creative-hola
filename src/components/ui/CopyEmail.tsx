"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Email link that turns into "Copy email" on hover.
 * Mouse/trackpad: click copies the address. Touch, keyboard modifiers
 * (Ctrl/Cmd/Shift) or a failed copy fall through to the normal mailto link.
 * All three labels share one grid cell, so the width never jumps.
 */
export default function CopyEmail({ className, email = SITE.email }: { className?: string; email?: string }) {
  const t = useTranslations("nav");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || e.metaKey || e.ctrlKey || e.shiftKey || !navigator.clipboard) return; // → mailto
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <a
      href={`mailto:${email}`}
      onClick={onClick}
      data-copied={copied || undefined}
      className={cn("copy-email group link-u inline-grid", className)}
      title={t("copyEmail")}
    >
      <span className='ce-layer ce-email'>{email}</span>
      <span aria-hidden='true' className='ce-layer ce-copy inline-flex items-center gap-[0.4em]'>
        <svg viewBox='0 0 24 24' className='size-[0.9em] shrink-0' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='square'>
          <rect x='8' y='8' width='12' height='12' />
          <path d='M16 8V4H4v12h4' />
        </svg>
        {t("copyEmail")}
      </span>
      <span aria-hidden='true' className='ce-layer ce-done inline-flex items-center gap-[0.4em]'>
        <svg viewBox='0 0 24 24' className='size-[0.9em] shrink-0' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='square'>
          <path d='M4 12.5l5 5L20 6.5' />
        </svg>
        {t("copied")}
      </span>
      <span role='status' className='sr-only'>{copied ? t("copied") : ""}</span>
    </a>
  );
}
