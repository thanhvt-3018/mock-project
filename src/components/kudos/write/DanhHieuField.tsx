"use client";

export function DanhHieuField({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-4 max-md:flex-col max-md:items-start">
        <label htmlFor="danhhieu-input" className="flex items-center gap-1 shrink-0 font-[family-name:var(--font-montserrat)]">
          <span className="text-[22px] font-bold leading-7 text-[#00101A] max-md:text-lg">
            Danh hiệu
          </span>
          <span className="text-base font-bold text-[#CF1322]">*</span>
        </label>
        <input
          id="danhhieu-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Dành tặng một danh hiệu cho đồng đội"
          aria-label="Danh hiệu"
          aria-describedby="danhhieu-helper"
          aria-invalid={!!error}
          className={`w-[514px] h-14 px-6 py-4 bg-white border rounded-lg text-base font-bold text-[#00101A] placeholder:text-[#999] placeholder:font-bold font-[family-name:var(--font-montserrat)] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#FFEA9E]
            max-md:w-full
            ${error ? "border-red-500" : "border-[#998C5F]"}`}
        />
      </div>
      <p id="danhhieu-helper" className="text-base font-bold leading-6 tracking-[0.15px] text-[#999] font-[family-name:var(--font-montserrat)] ml-auto w-[514px] max-md:w-full max-md:ml-0">
        Ví dụ: Người truyền động lực cho tôi. Danh hiệu sẽ hiển thị làm tiêu
        đề Kudos của bạn.
      </p>
    </div>
  );
}
