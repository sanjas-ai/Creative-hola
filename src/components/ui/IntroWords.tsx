import { Fragment } from "react";

/** Server-split words (not letters) that rise from masks with CSS only (first paint, no JS). */
export default function IntroWords({ text, delay = 0, step = 0.06 }: { text: string; delay?: number; step?: number }) {
  // Keep the last two words together so a title never ends with one lonely word
  // (and never split a hyphenated word: "no-shortcut" stays whole)
  const words = text.replace(/-/g, "\u2011").split(" ");
  if (words.length > 2 && (words.at(-2)! + words.at(-1)!).length <= 12) words.splice(-2, 2, `${words.at(-2)}\u00a0${words.at(-1)}`);
  return (
    // Whole words stay real text: crawlers and screen readers get the heading once.
    <>
      <span>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className='mask-word'>
              <span className='intro-word' style={{ "--d": `${delay + i * step}s` } as React.CSSProperties}>
                {i === words.length - 1 && /[^.]\.$/.test(w) ? <>{w.slice(0, -1)}<span className='dot'>.</span></> : w}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
