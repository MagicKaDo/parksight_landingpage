import { Navbar } from "@/components/parksight/navbar"
import { Hero } from "@/components/parksight/hero"
import { HowItWorks } from "@/components/parksight/how-it-works"
import { Features } from "@/components/parksight/features"
import { Team } from "@/components/parksight/team"
import { B2BCallout } from "@/components/parksight/b2b-callout"
import { Footer } from "@/components/parksight/footer"

export default function Page() {
  return (
    <div className="min-h-dvh">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Team />
        <B2BCallout />
      </main>
      <Footer />
    </div>
  )
}
