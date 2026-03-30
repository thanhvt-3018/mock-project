"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@/libs/supabase/client";
import { GoogleIcon } from "@/components/ui/icons/GoogleIcon";

const ERROR_MESSAGES: Record<string, string> = {
  auth_callback_failed: "Đăng nhập thất bại. Vui lòng thử lại.",
  access_denied: "Bạn đã hủy đăng nhập.",
};

const DEFAULT_ERROR_MESSAGE = "Có lỗi xảy ra. Vui lòng thử lại.";

export function GoogleLoginButton() {
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const errorParam = searchParams.get("error");

  const errorMessage = errorParam
    ? ERROR_MESSAGES[errorParam] ?? DEFAULT_ERROR_MESSAGE
    : null;

  async function handleLogin() {
    setIsLoading(true);

    // Clear error param on retry
    if (errorParam) {
      router.replace("/login");
    }

    // Mock login for development — POST to mock-login sets cookie and redirects
    const useMockLogin = process.env.NEXT_PUBLIC_MOCK_LOGIN === "true";

    if (useMockLogin) {
      // Submit a form POST to the mock-login API route (triggers redirect)
      const form = document.createElement("form");
      form.method = "POST";
      form.action = "/api/auth/mock-login";
      document.body.appendChild(form);
      form.submit();
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });

    if (error) {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={handleLogin}
        disabled={isLoading}
        className="flex h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[#FFEA9E] px-6 py-4 font-[family-name:var(--font-montserrat)] text-[18px] font-bold leading-7 text-[#00101A] transition-all hover:brightness-105 hover:-translate-y-px focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70 md:h-[60px] md:w-auto md:text-[22px]"
      >
        {isLoading ? (
          "Đang xử lý..."
        ) : (
          <>
            LOGIN With Google
            <GoogleIcon className="h-6 w-6" />
          </>
        )}
      </button>

      {errorMessage && (
        <p className="text-sm text-red-400" aria-live="polite" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
