import { Clock, Fuel, HeartHandshake, Smile } from "lucide-react"

const FEATURES = [
  {
    icon: Clock,
    title: "Oszczędność czasu",
    desc: "Eliminujesz codzienne minuty spędzone na poszukiwaniu wolnego miejsca parkingowego.",
  },
  {
    icon: Fuel,
    title: "Niższe koszty eksploatacji",
    desc: "Mniej kilometrów przejechanych w poszukiwaniu miejsca oznacza realne oszczędności na paliwie i mniejszą emisję CO₂.",
  },
  {
    icon: HeartHandshake,
    title: "Komfort parkowania",
    desc: "Informacja o dostępnych miejscach jeszcze przed wjazdem na teren osiedla.",
  },
  {
    icon: Smile,
    title: "Intuicyjna obsługa",
    desc: "Przejrzysty interfejs zaprojektowany z myślą o wygodzie każdego użytkownika.",
  },
]

export function Features() {
  return (
    <section
      id="korzysci"
      className="relative border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4a8a8c]">
              Co zyskujesz
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Realne korzyści. Każdego dnia.
            </h2>
          </div>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            Kluczowe zalety, które sprawiają, że ParkSight staje się
            nieodłącznym elementem codziennego parkowania.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-accent/40 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    i % 2 === 0
                      ? "bg-accent text-accent-foreground ring-1 ring-accent/40"
                      : "bg-primary text-primary-foreground ring-1 ring-primary/30"
                  }`}
                >
                  <f.icon className="h-6 w-6" aria-hidden />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
