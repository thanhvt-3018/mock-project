interface CountdownTileProps {
  value: number;
  label: string;
}

export function CountdownTile({ value, label }: CountdownTileProps) {
  const formatted = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="font-[family-name:var(--font-montserrat)] text-5xl font-bold text-white md:text-7xl">
        {formatted}
      </span>
      <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold tracking-[0.1px] text-white/60">
        {label}
      </span>
    </div>
  );
}
