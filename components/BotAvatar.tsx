const SHAPES = [
  "rounded-[28%]",
  "rounded-full",
  "rounded-[48%_48%_26%_26%]",
  "rounded-[50%_50%_50%_50%/62%_62%_38%_38%]",
  "rounded-[16%]",
  "rounded-[38%_62%_55%_45%/50%_40%_60%_50%]",
  "rounded-t-full rounded-b-[22%]",
  "rounded-[10%]",
];

export function BotAvatar({
  color,
  shape = 0,
  size = 32,
}: {
  color: string;
  shape?: number;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center gap-[12%] ${SHAPES[shape % SHAPES.length]}`}
      style={{ width: size, height: size, background: color }}
    >
      <span className="h-[26%] w-[10%] rounded-full bg-[#0a0a0a]" />
      <span className="h-[26%] w-[10%] rounded-full bg-[#0a0a0a]" />
    </span>
  );
}
