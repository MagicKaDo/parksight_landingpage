import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "./logo"

const NAV_LINKS = [
  { href: "#jak-to-dziala", label: "Jak to działa?" },
  { href: "#korzysci", label: "Korzyści" },
  { href: "#zespol", label: "Zespół" },
  { href: "#dla-zarzadcow", label: "Dla zarządców" },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-white/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#"
          className="flex items-center gap-2 text-base font-semibold tracking-tight"
          aria-label="ParkSight – strona główna"
        >
          <Logo className="h-7 w-7" />
          <span>ParkSight</span>
        </Link>

        <nav
          aria-label="Główna nawigacja"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          asChild
          className="rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90"
        >
          <Link href="#pobierz">Pobierz aplikację</Link>
        </Button>
      </div>
    </header>
  )
}
