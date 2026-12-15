// The logo mark matches app/icon.svg; the wordmark is one color.
export function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="8" className="fill-foreground" />
        <circle cx="16" cy="16" r="9.5" fill="none" strokeWidth="2" className="stroke-background" />
        <path d="M16 16V8.5A7.5 7.5 0 0 1 23.5 16Z" className="fill-background" />
        <circle cx="11.5" cy="19.5" r="1.75" className="fill-background" />
      </svg>
      <span className="text-base font-semibold tracking-tight collapsed:hidden">Job Hunter</span>
    </span>
  );
}
