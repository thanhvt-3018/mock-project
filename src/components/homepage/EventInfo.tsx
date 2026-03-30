export function EventInfo() {
  return (
    <div className="flex flex-col gap-2 font-[family-name:var(--font-montserrat)]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-base font-bold text-white">
        <span>Time: 26/12/2025</span>
        <span className="hidden text-white/40 sm:inline">|</span>
        <span>Venue: Âu Cơ Art Center</span>
      </div>
      <p className="text-sm text-white/60">
        Chương trình sẽ được livestream trên các kênh nội bộ Sun*
      </p>
    </div>
  );
}
