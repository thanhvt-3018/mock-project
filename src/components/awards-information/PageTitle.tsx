export function PageTitle() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p className="font-[family-name:var(--font-montserrat)] text-2xl font-bold leading-8 tracking-[0.5px] text-white">
        Sun* Annual Awards 2025
      </p>
      <h1
        className="font-[family-name:var(--font-montserrat)] text-[32px] font-bold leading-[44px] tracking-[-0.25px] text-[#FFEA9E] md:text-[57px] md:leading-[64px]"
        style={{
          textShadow: "0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287",
        }}
      >
        Hệ thống giải thưởng SAA 2025
      </h1>
    </div>
  );
}
