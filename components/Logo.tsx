export function Logo({ size = 56 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center gap-[3px] rounded-full bg-[#F2622A]"
      style={{ width: size, height: size }}
    >
      <span className="h-[26%] w-[11%] translate-x-[10%] rounded-full bg-black" />
      <span className="h-[26%] w-[11%] translate-x-[10%] rounded-full bg-black" />
    </span>
  );
}
