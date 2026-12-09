export function BotAvatar({ name, color, size = 32 }: { name: string; color: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full font-medium text-black"
      style={{ width: size, height: size, background: color, fontSize: Math.round(size * 0.42) }}
    >
      {name.charAt(0)}
    </span>
  );
}
