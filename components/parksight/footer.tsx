import Link from "next/link"
import { Mail, Instagram, Linkedin } from "lucide-react"
import { Logo } from "./logo"

const SOCIALS = [
  { href: "#", icon: Instagram, label: "Instagram" },
  { href: "#", icon: Linkedin, label: "LinkedIn" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-12">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-base font-semibold tracking-tight">
            <Logo className="h-7 w-7" />
            <span>ParkSight</span>
          </div>

          <Link
            href="mailto:kontakt@parksight.pl"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail
              className="h-4 w-4 text-primary transition-transform group-hover:-rotate-6"
              aria-hidden
            />
            kontakt@parksight.pl
          </Link>

          <ul className="flex items-center gap-2">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <s.icon className="h-4 w-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 ParkSight. Wszelkie prawa zastrzeżone.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/regulamin"
              target="_blank"
              className="transition-colors hover:text-foreground"
            >
              Regulamin
            </Link>
            <Link
              href="/polityka-prywatnosci"
              target="_blank"
              className="transition-colors hover:text-foreground"
            >
              Polityka prywatności
            </Link>
            <p className="font-mono">Inteligentne zarządzanie parkingiem.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
