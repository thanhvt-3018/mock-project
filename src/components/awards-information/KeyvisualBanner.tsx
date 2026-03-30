import Image from "next/image";

export function KeyvisualBanner() {
  return (
    <section className="relative h-[547px] w-full overflow-hidden">
      <Image
        src="/assets/homepage/hero-bg.png"
        alt="ROOT FURTHER keyvisual"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, #00101A -4.23%, rgba(0, 19, 32, 0.00) 52.79%)",
        }}
      />
    </section>
  );
}
