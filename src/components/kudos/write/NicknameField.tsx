"use client";

export function NicknameField({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
      <label className="flex items-center gap-1 shrink-0">
        <span className="text-[22px] font-bold leading-7 text-[#00101A] font-[family-name:var(--font-montserrat)] max-md:text-lg">
          Nickname ẩn danh
        </span>
        <span className="text-base font-bold text-[#CF1322]">*</span>
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`flex-1 h-14 px-6 py-4 border rounded-lg bg-white text-base font-bold text-[#00101A] font-[family-name:var(--font-montserrat)] outline-none focus:ring-2 focus:ring-[#FFEA9E] ${
          error ? "border-[#CF1322]" : "border-[#998C5F]"
        } max-md:w-full`}
        aria-label="Nickname ẩn danh"
        aria-invalid={!!error}
      />
    </div>
  );
}
