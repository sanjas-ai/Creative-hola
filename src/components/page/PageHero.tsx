import Label from "../ui/Label";
import IntroWords from "../ui/IntroWords";

export default function PageHero({ label, title, lead, children }: { label: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className='wrap pb-16 pt-[calc(var(--header-h)+clamp(4rem,12vw,10rem))] md:pb-24'>
      <Label className='intro'>{label}</Label>
      <h1 className='t-display mt-8 max-w-[16ch]'><IntroWords text={title} delay={0.05} /></h1>
      {lead && <p className='intro t-lead mt-10 max-w-[44ch] text-muted' style={{ "--d": "0.35s" } as React.CSSProperties}>{lead}</p>}
      {children}
    </section>
  );
}
