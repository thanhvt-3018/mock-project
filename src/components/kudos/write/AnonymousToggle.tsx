"use client";

export function AnonymousToggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center gap-4 h-7">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-5 h-5 accent-[#FFEA9E] cursor-pointer"
      />
      <span className="text-base text-[#999] font-[family-name:var(--font-montserrat)]">
        Gửi lời cám ơn và ghi nhận ẩn danh
      </span>
    </div>
  );
}
