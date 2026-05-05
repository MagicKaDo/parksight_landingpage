import Link from "next/link"
import { ArrowRight, Building2, Check, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"

const POINTS = [
  "Wykorzystanie istniejącej infrastruktury kamer na osiedlu",
  "Dostawa i montaż dodatkowych kamer w razie potrzeby",
  "Wdrożenie w ciągu kilku dni roboczych",
  "Kompleksowe raporty zajętości i statystyki dla zarządcy",
]

export function B2BCallout() {
  return (
    <section
      id="dla-zarzadcow"
      className="relative border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-[0_30px_80px_-30px_rgba(13,94,94,0.18)] sm:p-12 lg:p-16">
          {/* Subtle background grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "linear-gradient(#d6efe6 1px, transparent 1px), linear-gradient(90deg, #d6efe6 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse at center, black 40%, transparent 78%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#7ec4a8]/25 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                <Building2 className="h-3.5 w-3.5 text-primary" aria-hidden />
                Dla zarządców i wspólnot
              </div>

              <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
                Zarządzasz osiedlem?{" "}
                <span className="text-[#4a8a8c]">Nawiążmy współpracę.</span>
              </h2>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
                Wdrażamy inteligentne zarządzanie parkingiem na Twoim osiedlu.
                W pierwszej kolejności wykorzystujemy istniejący monitoring.
                W przypadku niewystarczającego pokrycia kamerami zapewniamy
                dostawę i montaż dodatkowego sprzętu — koszt infrastruktury
                dostosowujemy do aktualnych zasobów obiektu.
              </p>

              <ul className="mt-8 space-y-3">
                {POINTS.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    <span className="text-foreground/90">{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  <Link href="mailto:kontakt@parksight.pl" className="flex items-center gap-2">
                    Umów prezentację
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </Button>
                <Link
                  href="mailto:kontakt@parksight.pl"
                  className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  lub napisz: kontakt@parksight.pl
                </Link>
              </div>
            </div>

            {/* Right side: stat callouts */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <StatCard value="-43%" label="krążących aut na osiedlu" />
                <StatCard
                  value="+8 min"
                  label="zaoszczędzonych dziennie na mieszkańca"
                  accent
                />
                <StatCard
                  icon={Camera}
                  value="Działa"
                  label="na Twoich kamerach — dokupimy brakujące"
                  accent
                />
                <StatCard value="24/7" label="ciągły monitoring zajętości" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({
  value,
  label,
  accent = false,
  icon: Icon,
}: {
  value: string
  label: string
  accent?: boolean
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
}) {
  return (
    <div
      className={`rounded-2xl border p-5 backdrop-blur ${
        accent
          ? "border-accent/50 bg-accent/15"
          : "border-border bg-white/70"
      }`}
    >
      {Icon && (
        <Icon
          className={`mb-2 h-5 w-5 ${accent ? "text-primary" : "text-[#4a8a8c]"}`}
          aria-hidden
        />
      )}
      <div
        className={`font-mono text-2xl font-bold tracking-tight sm:text-3xl ${
          accent ? "text-primary" : "text-[#0d5e5e]"
        }`}
      >
        {value}
      </div>
      <div className="mt-1.5 text-xs leading-snug text-muted-foreground">
        {label}
      </div>
    </div>
  )
}
