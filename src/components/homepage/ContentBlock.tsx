import Image from "next/image";

export function ContentBlock() {
  return (
    <section className="mx-auto w-full max-w-[1152px] rounded-lg px-4 py-16 md:px-[104px] md:py-[120px]">
      <div className="flex flex-col items-center gap-8">
        <Image
          src="/assets/homepage/root-further-text.png"
          alt="ROOT FURTHER"
          width={400}
          height={80}
          className="h-auto w-[280px] md:w-[400px]"
        />
        <div className="flex flex-col gap-8 font-[family-name:var(--font-montserrat)] text-lg font-bold leading-8 text-white md:text-2xl md:leading-8">
          <p className="text-justify">
            Sun* Annual Awards 2025 với chủ đề &quot;ROOT FURTHER&quot; là sự
            kiện thường niên vinh danh những cá nhân và tập thể xuất sắc nhất
            của Sun*. Đây là dịp để chúng ta cùng nhìn lại hành trình một năm
            đầy nỗ lực, sáng tạo và cống hiến.
          </p>
          <p className="text-justify">
            Với thông điệp &quot;ROOT FURTHER&quot; — Bén rễ sâu hơn, vươn xa
            hơn — chúng ta tôn vinh giá trị của sự kiên trì, bền bỉ và khát
            vọng phát triển không ngừng. Mỗi thành tựu hôm nay đều bắt nguồn
            từ những nỗ lực âm thầm, những đóng góp tận tâm từ từng thành viên.
          </p>
          <p className="text-center text-base font-bold text-white/80 md:text-xl">
            &quot;Gốc rễ càng sâu, cành lá càng vươn xa.&quot;
          </p>
        </div>
      </div>
    </section>
  );
}
