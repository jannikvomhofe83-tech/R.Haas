import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Header, Footer, Reveal, TEL_HREF, TEL_DISPLAY, MAIL } from "@/components/site";

const PAGE_TITLE = "Kontakt – R. Haas GmbH | Heizung & Sanitär Wartenberg";
const PAGE_DESC =
  "Kontaktieren Sie die R. Haas GmbH in Wartenberg – Heizungsbau, Sanitär und Badsanierung. Rufen Sie an oder schreiben Sie uns eine E-Mail.";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:url", content: "/kontakt" },
    ],
    links: [{ rel: "canonical", href: "/kontakt" }],
  }),
  component: KontaktPage,
});

function KontaktPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="section-pad bg-background">
          <div className="container-page">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-sm font-semibold tracking-[0.18em] uppercase text-copper">
                  Kontakt
                </p>
                <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground">
                  Lassen Sie uns über Ihr Projekt sprechen
                </h1>
                <p className="mt-5 text-lg text-muted-foreground">
                  Ob neue Heizung, Traumbad oder schnelle Reparatur – rufen Sie uns an oder
                  schreiben Sie uns eine E-Mail. Wir freuen uns auf Sie.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch">
              <Reveal>
                <div className="card-soft h-full p-7 sm:p-8 bg-card">
                  <h2 className="font-display text-xl font-bold text-foreground">
                    R. Haas GmbH
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Heizungsbau & Sanitärinstallation
                  </p>

                  <ul className="mt-6 space-y-5 text-sm">
                    <li className="flex gap-3">
                      <MapPin className="h-5 w-5 text-copper shrink-0 mt-0.5" />
                      <span className="text-foreground">
                        Heimstraße 6<br />85456 Wartenberg
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Phone className="h-5 w-5 text-copper shrink-0 mt-0.5" />
                      <a href={TEL_HREF} className="text-foreground hover:text-primary font-medium">
                        {TEL_DISPLAY}
                      </a>
                    </li>
                    <li className="flex gap-3">
                      <Mail className="h-5 w-5 text-copper shrink-0 mt-0.5" />
                      <a
                        href={`mailto:${MAIL}`}
                        className="text-foreground hover:text-primary break-all"
                      >
                        {MAIL}
                      </a>
                    </li>
                    <li className="flex gap-3">
                      <Clock className="h-5 w-5 text-copper shrink-0 mt-0.5" />
                      <span className="text-foreground">
                        Mo – Fr: 08:00 – 17:00 Uhr<br />
                        und nach Vereinbarung
                      </span>
                    </li>
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={TEL_HREF} className="btn-primary">
                      <Phone className="h-4 w-4" /> Jetzt anrufen
                    </a>
                    <a href={`mailto:${MAIL}`} className="btn-ghost">
                      <Mail className="h-4 w-4" /> E-Mail schreiben
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-border shadow-soft">
                  <iframe
                    title="Standort R. Haas GmbH, Heimstraße 6, 85456 Wartenberg"
                    src="https://www.google.com/maps?q=Heimstra%C3%9Fe+6,+85456+Wartenberg&output=embed"
                    width="100%"
                    height="100%"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-full w-full min-h-[320px]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
