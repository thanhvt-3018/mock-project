import Image from "next/image";
import { GoogleLoginButton } from "./GoogleLoginButton";

export function LoginHero() {
  return (
    <section className="relative z-[4] flex min-h-[calc(100vh-91px)] flex-col justify-center px-4 py-12 pt-32 md:px-10 md:py-16 md:pt-36 lg:px-36 lg:py-24 lg:pt-44">
      <div className="flex flex-col gap-20">
        {/* Key Visual - ROOT FURTHER logo */}
        <Image
          src="/assets/homepage/root-further-logo.png"
          alt="ROOT FURTHER"
          width={451}
          height={200}
          className="h-auto w-[280px] md:w-[360px] lg:w-[451px]"
          priority
        />

        {/* Description + Login Button */}
        <div className="flex flex-col gap-6 pl-0 md:pl-4">
          <div className="max-w-[480px]">
            <p className="font-[family-name:var(--font-montserrat)] text-base font-bold leading-7 tracking-[0.5px] text-white md:text-lg md:leading-9 lg:text-xl lg:leading-[40px]">
              Bắt đầu hành trình của bạn cùng SAA 2025.
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-base font-bold leading-7 tracking-[0.5px] text-white md:text-lg md:leading-9 lg:text-xl lg:leading-[40px]">
              Đăng nhập để khám phá!
            </p>
          </div>

          <GoogleLoginButton />
        </div>
      </div>
    </section>
  );
}
