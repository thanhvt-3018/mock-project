export function SectionHeader({
  subtitle,
  heading,
}: {
  subtitle: string;
  heading: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-bold text-white tracking-[0.25px]">
        {subtitle}
      </p>
      <hr className="border-[#2E3940]" />
      <h2 className="text-[36px] font-bold leading-[44px] tracking-[0.1px] text-[#FFEA9E] font-[family-name:var(--font-montserrat)]">
        {heading}
      </h2>
    </div>
  );
}
