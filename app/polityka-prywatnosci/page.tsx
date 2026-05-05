import Link from "next/link"
import { Logo } from "@/components/parksight/logo"

export default function PolitykaPrywatnosciPage() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-white/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-4xl items-center px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight"
            aria-label="ParkSight – strona główna"
          >
            <Logo className="h-7 w-7" />
            <span>ParkSight</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Polityka Prywatności aplikacji ParkSight
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Ostatnia aktualizacja: 29 kwietnia 2026 r.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-foreground/90">
          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              1. Kto jest administratorem Twoich danych?
            </h2>
            <p className="mt-3">
              Administratorem danych osobowych Użytkowników aplikacji ParkSight
              jest [Twoje Imię i Nazwisko / Nazwa Firmy] z siedzibą w [Adres,
              jeśli dotyczy], e-mail: [Adres e-mail kontaktowy].
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              2. Jakie dane przetwarzamy i dlaczego?
            </h2>
            <div className="mt-3 space-y-3">
              <p>
                Gromadzimy i przetwarzamy Twoje dane w celu świadczenia usług
                drogą elektroniczną (zgodnie z RODO):
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Dane logowania</strong> (e-mail, nazwa użytkownika,
                  hasło w formie zaszyfrowanej): niezbędne do utworzenia i obsługi
                  Twojego konta w Aplikacji oraz zabezpieczenia dostępu.
                </li>
                <li>
                  <strong>Dane o aktywności</strong> (ulubione osiedla, zdobyte
                  osiągnięcia, zgłoszenia miejsc): przetwarzane w celu świadczenia
                  głównych funkcji Aplikacji i personalizacji doświadczenia
                  użytkownika.
                </li>
                <li>
                  <strong>Dane techniczne</strong> (ID urządzenia, adres IP):
                  wykorzystywane w celach analitycznych oraz do wysyłania
                  systemowych powiadomień push.
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              3. Podstawa prawna przetwarzania
            </h2>
            <p className="mt-3">
              Przetwarzamy Twoje dane na podstawie art. 6 ust. 1 lit. b RODO
              (niezbędność do wykonania umowy – czyli akceptacji Regulaminu),
              a w niektórych przypadkach na podstawie naszego prawnie
              uzasadnionego interesu (art. 6 ust. 1 lit. f RODO) np. do celów
              analitycznych i zapobiegania oszustwom.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              4. Komu udostępniamy Twoje dane?
            </h2>
            <p className="mt-3">
              Nie sprzedajemy Twoich danych osobowych. Mogą one zostać powierzone
              zaufanym podmiotom trzecim wyłącznie w celu technicznego utrzymania
              Aplikacji (np. dostawcom infrastruktury serwerowej utrzymującym API
              pod adresem api.ttc.ovh).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              5. Jak długo przechowujemy dane?
            </h2>
            <p className="mt-3">
              Twoje dane przechowujemy przez okres posiadania aktywnego konta
              w Aplikacji. W momencie usunięcia konta dane zostają trwale
              usunięte lub zanonimizowane.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              6. Twoje prawa (RODO)
            </h2>
            <div className="mt-3 space-y-3">
              <p>Masz prawo w dowolnym momencie do:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>dostępu do swoich danych osobowych,</li>
                <li>ich sprostowania lub aktualizacji,</li>
                <li>
                  żądania usunięcia danych (&bdquo;prawo do bycia
                  zapomnianym&rdquo;),
                </li>
                <li>ograniczenia przetwarzania lub wniesienia sprzeciwu.</li>
              </ul>
              <p>
                Aby skorzystać ze swoich praw, skontaktuj się z nami pod
                adresem: [Adres e-mail kontaktowy].
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              7. Zmiany w Polityce Prywatności
            </h2>
            <p className="mt-3">
              Możemy aktualizować niniejszą Politykę. O wszelkich istotnych
              zmianach poinformujemy Cię z poziomu Aplikacji.
            </p>
          </section>

          <div className="rounded-xl border border-border/80 bg-muted/50 p-6">
            <p className="text-muted-foreground">
              W razie pytań dotyczących polityki prywatności prosimy o kontakt
              pod adresem:{" "}
              <Link
                href="mailto:kontakt@parksight.pl"
                className="font-medium text-primary hover:underline"
              >
                kontakt@parksight.pl
              </Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto w-full max-w-4xl px-4 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          <p>© 2026 ParkSight. Wszelkie prawa zastrzeżone.</p>
        </div>
      </footer>
    </div>
  )
}
