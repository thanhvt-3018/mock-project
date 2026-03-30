import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Image from "next/image";
import { createClient } from "@/libs/supabase/server";
import { LoginHeader } from "@/components/login/LoginHeader";
import { LoginHero } from "@/components/login/LoginHero";
import { LoginFooter } from "@/components/login/LoginFooter";

export const metadata = {
  title: "Đăng nhập — SAA 2025",
};

export default async function LoginPage() {
  // Check mock auth cookie first
  const cookieStore = await cookies();
  const hasMockAuth = cookieStore.get("mock-auth")?.value === "true";

  if (hasMockAuth) {
    redirect("/");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  return (
    <div className="relative min-h-screen bg-[#00101A]">
      {/* Background key visual */}
      <Image
        src="/assets/homepage/hero-bg.png"
        alt=""
        fill
        className="z-[1] object-cover"
        priority
      />

      {/* Gradient overlay left → right */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0, 16, 26, 0) 100%)",
        }}
      />

      {/* Gradient overlay bottom → top */}
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(0deg, #00101A 22.48%, rgba(0, 19, 32, 0) 51.74%)",
        }}
      />

      <LoginHeader />
      <LoginHero />
      <LoginFooter />
    </div>
  );
}
