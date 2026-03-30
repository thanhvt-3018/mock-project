"use client";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string | null;
  children: React.ReactNode;
}

export function FormField({ label, htmlFor, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 w-full">
      <label
        htmlFor={htmlFor}
        className="text-[22px] font-bold leading-7 font-[family-name:var(--font-montserrat)] text-[#00101A] shrink-0"
      >
        {label}
      </label>
      <div className="flex-1 w-full">
        {children}
        {error && (
          <p
            className="text-red-600 text-sm mt-1"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
