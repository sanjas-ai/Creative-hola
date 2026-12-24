import { createElement, type HTMLAttributes } from "react";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Props = HTMLAttributes<HTMLElement> & {
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  text: string;
} & Record<`data-${string}`, string>;

/**
 * Text that the motion engine may split into lines/words.
 * The text is set as raw HTML, so React never tracks its child nodes —
 * GSAP SplitText can rewrite them without breaking React updates/unmounts.
 */
// A title's closing full stop is painted terracotta: "Let’s talk."
const withDot = (html: string) => html.replace(/([^.])\.$/, '$1<span class="dot">.</span>');
export default function SplitTarget({ as = "h2", text, ...rest }: Props) {
  return createElement(as, { ...rest, dangerouslySetInnerHTML: { __html: /^h[1-3]$/.test(as) ? withDot(escape(text.trim())) : escape(text) } });
}
