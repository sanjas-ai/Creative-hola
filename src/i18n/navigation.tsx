import type { ComponentProps } from "react";
import { createNavigation } from "next-intl/navigation";
import { matchInternal, routing } from "./routing";

const nav = createNavigation(routing);
export const { redirect, usePathname, useRouter, getPathname } = nav;
/** The typed next-intl Link, for callers that already have { pathname, params } */
export const TypedLink = nav.Link;

type Props = Omit<ComponentProps<typeof nav.Link>, "href"> & { href: string };

/**
 * Link that takes a plain internal path ("/projects/soqueta") and renders the
 * localized URL ("/proyectos/soqueta" in Spanish, "/en/projects/soqueta" in English).
 */
export function Link({ href, ...rest }: Props) {
  const [path, qs] = href.split("?");
  const hit = matchInternal(path);
  const query = qs ? Object.fromEntries(new URLSearchParams(qs)) : undefined;
  const target = hit
    ? hit.params || query ? { pathname: hit.pathname, ...(hit.params && { params: hit.params }), ...(query && { query }) } : hit.pathname
    : href;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <nav.Link href={target as any} {...rest} />;
}
