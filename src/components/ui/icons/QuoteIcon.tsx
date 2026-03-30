export function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 21C3 21 5 19 5 15V7C5 5.89543 5.89543 5 7 5H10C11.1046 5 12 5.89543 12 7V11C12 12.1046 11.1046 13 10 13H7L3 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 21C15 21 17 19 17 15V7C17 5.89543 17.8954 5 19 5H22C23.1046 5 24 5.89543 24 7V11C24 12.1046 23.1046 13 22 13H19L15 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
