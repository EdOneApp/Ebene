export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M4 26 L4 6 L20 6 C25 6 27 9 27 12 C27 14.5 25.5 16 24 16.5 C26 17 28 18.5 28 21.5 C28 25 25.5 26 20 26 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M9 6 L18 -1" stroke="currentColor" strokeWidth="2" transform="translate(0,7)" />
    </svg>
  );
}
