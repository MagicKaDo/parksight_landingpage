import { Camera, Cpu, Car } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const STEPS = [
  {
    icon: Camera,
    step: "01",
    title: "Analiza obrazu",
    desc: "System w sposób ciągły przetwarza obraz z kamer zainstalowanych na terenie osiedla.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "Detekcja AI",
    desc: "Algorytmy sztucznej inteligencji w ułamku sekundy identyfikują wolne miejsca parkingowe.",
  },
  {
    icon: Car,
    step: "03",
    title: "Nawigacja do miejsca",
    desc: "Otrzymujesz powiadomienie i zostajesz skierowany bezpośrednio do wolnego miejsca na mapie.",
  },
]

export function HowItWorks() {
  return (
    <section
      id="jak-to-dziala"
      className="relative border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4a8a8c]">
            Jak to działa
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Prosty proces. Sprawdzona technologia.
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            Wdrożenie nie wymaga dodatkowej infrastruktury ani prac budowlanych.
            Wykorzystujemy istniejący monitoring osiedlowy.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <Card
              key={s.step}
              className="relative overflow-hidden border-border/80 bg-card transition-colors hover:border-primary/40"
            >
              <CardContent className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-foreground">
                    <s.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {s.step}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
