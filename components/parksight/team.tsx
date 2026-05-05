import { User } from "lucide-react"

const MEMBERS = [
  {
    name: "Dorian Szymański",
    role: "Full-Stack Developer",
    desc: "Odpowiada za architekturę systemu, backend (FastAPI) oraz integrację z modelem AI.",
  },
  {
    name: "Maciej Kowalski",
    role: "Mobile Developer",
    desc: "Projektuje i rozwija aplikację mobilną w technologii Flutter.",
  },
  {
    name: "Kacper Nowak",
    role: "AI / ML Engineer",
    desc: "Trenuje i optymalizuje modele detekcji obiektów (YOLO) na potrzeby analizy parkingu.",
  },
]

export function Team() {
  return (
    <section
      id="zespol"
      className="relative border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4a8a8c]">
            Zespół
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Ludzie, którzy stoją za ParkSight.
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            Trzyosobowy zespół inżynierów łączący kompetencje z zakresu
            programowania, sztucznej inteligencji i projektowania aplikacji mobilnych.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MEMBERS.map((m) => (
            <div
              key={m.name}
              className="group rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-primary/40 sm:p-8"
            >
              {/* Placeholder avatar */}
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <User className="h-9 w-9 text-muted-foreground" aria-hidden />
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {m.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#4a8a8c]">
                {m.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
