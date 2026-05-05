import Link from "next/link"
import { Smartphone, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhoneMockup } from "./phone-mockup"

export function Hero() {
  return (
    <section
      id="pobierz"
      className="relative overflow-hidden border-b border-border/60"
    >
      {/* Ambient blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-primary/20 blur-3xl animate-parksight-drift"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-accent/15 blur-3xl animate-parksight-drift"
        style={{ animationDelay: "3s" }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-28">
        <div className="lg:col-span-7">

          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Koniec z krążeniem po osiedlu.{" "}
            <span className="text-[#4a8a8c]">Parkuj inteligentnie.</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            ParkSight analizuje obraz z kamer na Twoim osiedlu i w czasie
            rzeczywistym wskazuje wolne miejsca parkingowe. Wystarczy otworzyć
            aplikację, sprawdzić mapę i zaparkować bez zbędnego szukania.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <Link href="#pobierz" className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" aria-hidden />
                Pobierz aplikację
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-border bg-transparent px-6 text-base font-semibold text-foreground hover:bg-card"
            >
              <Link href="#dla-zarzadcow" className="flex items-center gap-2">
                <Building2 className="h-5 w-5" aria-hidden />
                Zgłoś swoje osiedle
              </Link>
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 sm:gap-6">
            {[
              { v: "15 min", l: "oszczędności dziennie" },
              { v: "<1 s", l: "czas reakcji AI" },
              { v: "24/7", l: "monitoring zajętości" },
            ].map((s) => (
              <div key={s.l} className="border-l border-border pl-3">
                <dt className="font-mono text-lg font-semibold text-foreground sm:text-xl">
                  {s.v}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <PhoneMockup />
        </div>
      </div>
    </section>
  )
}
