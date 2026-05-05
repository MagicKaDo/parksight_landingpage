import Link from "next/link"
import { Logo } from "@/components/parksight/logo"

export default function RegulaminPage() {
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
          Regulamin aplikacji mobilnej ParkSight
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Ostatnia aktualizacja: 29 kwietnia 2026 r.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-foreground/90">
          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              §&nbsp;1. Postanowienia ogólne
            </h2>
            <div className="mt-3 space-y-3">
              <p>
                Niniejszy regulamin określa zasady korzystania z aplikacji
                mobilnej ParkSight (dalej: &bdquo;Aplikacja&rdquo;).
              </p>
              <p>
                Właścicielem i administratorem Aplikacji jest [Twoje Imię
                i Nazwisko / Nazwa Firmy] z siedzibą w [Adres siedziby, jeśli
                dotyczy], NIP: [NIP, jeśli masz firmę], e-mail: [Adres e-mail
                kontaktowy] (dalej: &bdquo;Administrator&rdquo;).
              </p>
              <p>
                Aplikacja służy do monitorowania dostępności miejsc parkingowych
                na wybranych osiedlach, zgłaszania problemów (np. nieprawidłowo
                zaparkowanych pojazdów) oraz zarządzania listą ulubionych
                lokalizacji.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              §&nbsp;2. Wymagania techniczne
            </h2>
            <div className="mt-3 space-y-3">
              <p>
                Do korzystania z Aplikacji niezbędne jest urządzenie mobilne
                (smartfon, tablet) z systemem operacyjnym Android lub iOS oraz
                aktywne połączenie z Internetem.
              </p>
              <p>
                Pobranie Aplikacji ze sklepów Google Play i Apple App Store jest
                bezpłatne.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              §&nbsp;3. Rejestracja i konto użytkownika
            </h2>
            <div className="mt-3 space-y-3">
              <p>
                Pełny dostęp do funkcji Aplikacji wymaga założenia darmowego
                konta.
              </p>
              <p>
                Podczas rejestracji Użytkownik podaje: nazwę użytkownika, adres
                e-mail oraz hasło.
              </p>
              <p>
                Użytkownik zobowiązuje się do podania prawdziwych danych oraz
                zabezpieczenia hasła przed dostępem osób trzecich.
              </p>
              <p>
                Użytkownik może w każdej chwili usunąć swoje konto, kontaktując
                się z Administratorem.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              §&nbsp;4. Zasady korzystania z Aplikacji
            </h2>
            <div className="mt-3 space-y-3">
              <p>
                Użytkownik zobowiązuje się do korzystania z Aplikacji zgodnie
                z jej przeznaczeniem, polskim prawem oraz dobrymi obyczajami.
              </p>
              <p>
                Zabrania się działań mogących zakłócić poprawne działanie
                Aplikacji (np. ataki hakerskie) oraz przesyłania treści
                o charakterze bezprawnym.
              </p>
              <p>
                Administrator zastrzega sobie prawo do zablokowania lub usunięcia
                konta Użytkownika w przypadku rażącego naruszenia Regulaminu.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              §&nbsp;5. Powiadomienia
            </h2>
            <div className="mt-3 space-y-3">
              <p>
                Aplikacja wykorzystuje system powiadomień push (np. informowanie
                o nowych osiągnięciach/achievementach).
              </p>
              <p>
                Użytkownik może w każdej chwili zarządzać zgodami na
                powiadomienia z poziomu ustawień swojego systemu operacyjnego.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              §&nbsp;6. Odpowiedzialność i reklamacje
            </h2>
            <div className="mt-3 space-y-3">
              <p>
                Administrator dokłada wszelkich starań, aby dane o zajętości
                parkingów były dokładne i aktualne, jednak nie gwarantuje w 100%
                ich bezbłędności i nie ponosi odpowiedzialności za szkody wynikłe
                z ich wykorzystania.
              </p>
              <p>
                Reklamacje i problemy techniczne można zgłaszać na adres e-mail:
                [Adres e-mail kontaktowy]. Odpowiedź nastąpi w terminie do 14
                dni roboczych.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              §&nbsp;7. Postanowienia końcowe
            </h2>
            <div className="mt-3 space-y-3">
              <p>
                Administrator zastrzega sobie prawo do zmiany Regulaminu.
                O zmianach Użytkownicy zostaną powiadomieni z odpowiednim
                wyprzedzeniem w Aplikacji.
              </p>
              <p>Regulamin wchodzi w życie z dniem [Data publikacji].</p>
            </div>
          </section>

          <div className="rounded-xl border border-border/80 bg-muted/50 p-6">
            <p className="text-muted-foreground">
              W razie pytań dotyczących regulaminu prosimy o kontakt pod
              adresem:{" "}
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
