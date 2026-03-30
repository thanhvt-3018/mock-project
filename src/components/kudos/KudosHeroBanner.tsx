import { KudosInputBar } from "./KudosInputBar";
import { KudosSearchBar } from "./KudosSearchBar";

export function KudosHeroBanner({
  onComposeClick,
}: {
  onComposeClick?: () => void;
}) {
  return (
    <section
      className="relative w-full h-[350px] md:h-[512px] bg-cover bg-center flex items-end"
      style={{ backgroundImage: "url('/assets/homepage/hero-bg.png')" }}
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(25deg, #00101A 14.74%, rgba(0, 19, 32, 0.00) 47.8%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1152px] mx-auto px-4 md:px-10 lg:px-36 pb-16 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-base font-bold text-white">
            Hệ thống ghi nhận và cảm ơn
          </p>
          <h1
            className="text-4xl md:text-[57px] font-bold leading-tight md:leading-[64px] tracking-[-0.25px] text-[#FFF8E1] font-[family-name:var(--font-montserrat)]"
            style={{
              textShadow: "0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287",
            }}
          >
            KUDOS
          </h1>
        </div>
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
          <KudosInputBar onClick={onComposeClick} />
          <KudosSearchBar />
        </div>
      </div>
    </section>
  );
}
