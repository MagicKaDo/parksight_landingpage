export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground ring-1 ring-primary/30 shadow-sm ${className ?? ""}`}
      aria-hidden
    >
      <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(77,209,174,0.9)]" />
      <span className="text-[11px] font-bold tracking-tighter">P</span>
    </span>
  )
}
