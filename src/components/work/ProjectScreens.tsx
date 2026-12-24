import Image from "next/image";

type Props = { prefix: string; title: string; labels: [string, string, string] };

export default function ProjectScreens({ prefix, title, labels }: Props) {
  return (
    <figure className="wrap pb-16 md:pb-24">
      <figcaption className="t-label border-t border-line pt-5">{labels[0]}</figcaption>
      <fieldset className="mt-5 flex gap-6 md:hidden" aria-label={labels[0]}>
        {labels.slice(1).map((label, index) => (
          <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
            <input type="radio" name={prefix} value={index} defaultChecked={index === 0} className="accent-current" />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="case-screens grid items-center justify-items-center gap-[4%] bg-hd/5 p-4 md:mt-6 md:grid-cols-[4fr_1fr] md:p-[5%]">
        <Image src={`/images/work/${prefix}-desktop.webp`} alt={`${title} — ${labels[1]}`}
          width={1250} height={712} unoptimized className="h-auto w-full shadow-xl" />
        <Image src={`/images/work/${prefix}-mobile.webp`} alt={`${title} — ${labels[2]}`}
          width={360} height={811} unoptimized className="h-auto w-[min(100%,32svh)] rounded-xl shadow-xl md:w-full" />
      </div>
    </figure>
  );
}
