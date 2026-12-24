export default function Arrow({ className = "size-4", direction = "right" }: { className?: string; direction?: "right" | "up-right" | "left" | "up" | "down" }) {
  const rotate = { right: 0, "up-right": -45, left: 180, up: -90, down: 90 }[direction];
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ transform: `rotate(${rotate}deg)` }}>
      <path d='M1 8h13M9 3l5 5-5 5' stroke='currentColor' strokeWidth='1.3' strokeLinecap='square' />
    </svg>
  );
}
