import { cn } from "@/lib/utils";

type Props = { children: React.ReactNode; className?: string; index?: string } & React.HTMLAttributes<HTMLParagraphElement> &
  Record<`data-${string}`, string>;

/** Small section label: a solid square in the section accent + name. */
export default function Label({ children, className, index: _index, ...attrs }: Props) {
  void _index;
  return (
    <p className={cn("t-label flex items-center gap-2.5", className)} {...attrs}>
      <span aria-hidden='true' className='inline-block size-2.5 shrink-0 bg-accent' />
      <span>{children}</span>
    </p>
  );
}
