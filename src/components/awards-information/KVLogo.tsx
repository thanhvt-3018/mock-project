import Image from "next/image";

export function KVLogo() {
  return (
    <div className="flex items-center justify-center">
      <Image
        src="/assets/homepage/root-further-logo.png"
        alt="ROOT FURTHER"
        width={451}
        height={150}
        className="h-auto w-[280px] md:w-[451px]"
      />
    </div>
  );
}
