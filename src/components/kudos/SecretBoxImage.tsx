"use client";

export function SecretBoxImage({
  disabled,
  isLoading,
  onClick,
}: {
  disabled: boolean;
  isLoading: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={disabled || isLoading ? undefined : onClick}
      disabled={disabled}
      className={`w-[557px] max-w-full aspect-square relative ${
        disabled
          ? "opacity-50 cursor-not-allowed"
          : isLoading
            ? "cursor-wait pointer-events-none"
            : "cursor-pointer hover:scale-[1.02] hover:brightness-110"
      } transition-transform duration-200 ease-in-out`}
      aria-label="Mở Secret Box"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/kudos/secret-box-unopened.svg"
        alt="Secret Box gift"
        className="w-full h-full object-contain"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/kudos/secret-box-sparkle.png"
        alt="Sparkle effect"
        className="absolute inset-0 w-[98%] h-[98%] m-auto object-contain pointer-events-none"
      />
    </button>
  );
}
