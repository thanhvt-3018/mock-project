import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/ui/icons/ArrowUpRightIcon";

export function KudosBanner() {
  return (
    <section className="mx-auto w-full max-w-[1224px] px-4 md:px-0">
      <div className="relative flex min-h-[400px] overflow-hidden rounded-2xl md:h-[500px]">
        {/* Background */}
        <Image
          src="/assets/homepage/kudos-bg.png"
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 1224px) 100vw, 1224px"
        />

        {/* Content overlay */}
        <div className="relative z-10 flex w-full flex-col justify-center gap-8 p-8 md:w-[457px] md:p-16">
          <div className="flex flex-col gap-4">
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold uppercase tracking-wider text-[#DBD1C1]">
              Phong trào ghi nhận
            </span>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-white md:text-4xl">
              Sun* Kudos
            </h2>
            <p className="font-[family-name:var(--font-montserrat)] text-sm leading-6 text-[#DBD1C1] md:text-base">
              Cùng lan tỏa văn hóa ghi nhận và tri ân trong Sun*. Hãy gửi lời
              cảm ơn đến những đồng nghiệp đã đồng hành và hỗ trợ bạn.
            </p>
          </div>

          <Link
            href="/kudos"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#998C5F] bg-[rgba(255,234,158,0.1)] px-6 py-4 font-[family-name:var(--font-montserrat)] text-base font-bold text-white transition-colors duration-200 hover:bg-[#FFEA9E] hover:text-[#00101A]"
          >
            Chi tiết
            <ArrowUpRightIcon className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </section>
  );
}
