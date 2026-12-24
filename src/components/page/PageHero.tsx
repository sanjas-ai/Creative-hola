import Label from "../ui/Label";

export default function PageHero({ label, title, lead, children }: { label: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className='wrap pb-12 pt-[calc(var(--header-h)+clamp(3rem,6vw,7rem))] md:pb-20'>
      <Label className='intro border-t border-line pt-4'>{label}</Label>
      <div className='grid-12 mt-9 items-end gap-y-6 md:mt-14'>
        <h1 className='intro col-span-12 min-w-0 [overflow-wrap:anywhere] text-[clamp(2.25rem,8vw,8.5rem)] leading-[0.98] font-medium tracking-[-0.065em] lg:col-span-7'>{title}</h1>
        {lead && <p className='intro col-span-12 max-w-[46ch] text-lg leading-snug tracking-tight text-muted lg:col-span-5 lg:pb-1 xl:text-xl' style={{ "--d": "0.35s" } as React.CSSProperties}>{lead}</p>}
      </div>
      {children}
    </section>
  );
}
