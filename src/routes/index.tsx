import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone,
  Thermometer,
  Wind,
  Droplets,
  Wrench,
  ShowerHead,
  Briefcase,
  Award,
  Users,
  Home as HomeIcon,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";
import heroBath from "@/assets/hero-bath.jpg";
import heroHeatpump from "@/assets/hero-heatpump.jpg";
import heroShower from "@/assets/hero-shower.jpg";
import heroBoiler from "@/assets/hero-boiler.jpg";
import aboutTeam from "@/assets/about-team.jpg";
import trustImg from "@/assets/hero-trust.jpg";
import { Header, Footer, Reveal, TEL_HREF, TEL_DISPLAY } from "@/components/site";

const SITE_TITLE =
  "R. Haas GmbH – Heizung & Sanitär Wartenberg | Heizungsbauer & Badsanierung";
const SITE_DESC =
  "Familienbetrieb seit 2010 für Heizungsbau, Sanitärinstallation und Badsanierung in Wartenberg & im Landkreis Erding. Meisterbetrieb, SHK-Innungsmitglied.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      {
        name: "keywords",
        content:
          "Heizung Wartenberg, Sanitär Wartenberg, Heizungsbauer Wartenberg, Sanitär Erding, Badsanierung Landkreis Erding, SHK Wartenberg, R. Haas GmbH",
      },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/og-image.jpg" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESC },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Plumber",
          name: "R. Haas GmbH – Heizungsbau & Sanitärinstallation",
          image: "/og-image.jpg",
          telephone: "+49 8762 2733",
          email: "r.haas-heizung-sanitaer@t-online.de",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Heimstraße 6",
            postalCode: "85456",
            addressLocality: "Wartenberg",
            addressRegion: "Bayern",
            addressCountry: "DE",
          },
          areaServed: "Landkreis Erding",
          founder: "Armin & Rudolf Haas",
          foundingDate: "2010",
        }),
      },
    ],
  }),
  component: Landing,
});

const HERO_IMAGES = [
  { src: heroBath, alt: "Modernes, lichtdurchflutetes Badezimmer mit freistehender Wanne und Kupfer-Armaturen" },
  { src: heroHeatpump, alt: "Moderne Luft-Wärmepumpe an einem Wohnhaus" },
  { src: heroShower, alt: "Modernes Badezimmer mit begehbarer Dusche und Kupfer-Armaturen" },
  { src: heroBoiler, alt: "Moderne Heizungsanlage mit Gastherme und Kupferrohren" },
];

function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setActive((i) => (i + 1) % HERO_IMAGES.length),
      5500,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((img, i) => (
          <img
            key={img.src}
            src={img.src}
            alt={i === active ? img.alt : ""}
            aria-hidden={i !== active}
            loading={i === 0 ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out"
            style={{ opacity: i === active ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      <div className="container-page relative z-10 flex min-h-[640px] items-center py-24 md:min-h-[720px] lg:min-h-[760px]">
        <div className="max-w-2xl">
          <p className="rise text-xs sm:text-sm font-bold tracking-wide text-white/90">
            R. Haas GmbH – Heizung &amp; Sanitär
          </p>
          <h1 className="rise mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-[1.15] text-white">
            R. Haas: Ihr Partner für Heizung &amp; Sanitär in Wartenberg
          </h1>
          <p className="rise mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-white/90">
            Willkommen bei R. Haas – Ihrem Familienbetrieb für Heizung und Sanitär in
            Wartenberg und im Landkreis Erding.
            <br />
            Seit 2010 stehen wir für ehrliche Handwerksarbeit, Qualität und persönliche
            Betreuung – von der ersten Beratung bis zur finalen Umsetzung. Ob Heizungsbau,
            Badsanierung oder schnelle Reparatur – bei uns erhalten Sie alles aus einer Hand.
          </p>
          <div className="rise mt-8">
            <a href={TEL_HREF} className="btn-primary">
              <Phone className="h-4 w-4" /> Jetzt Anrufen
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    icon: Droplets,
    name: "Sanitär",
    title: "Sanitärinstallationen – Zuverlässig und effizient",
    text:
      "Profitieren Sie von unseren maßgeschneiderten Sanitärlösungen für Ihr Zuhause. Wir bieten professionelle Installationen und Wartung, die für zuverlässige Wasserversorgung und Abwasserentsorgung sorgen.",
  },
  {
    icon: Thermometer,
    name: "Heizung",
    title: "Heizungstechnik – Komfortabel und energieeffizient",
    text:
      "Optimieren Sie Ihre Heizsysteme mit modernen und nachhaltigen Heizlösungen. Wir beraten Sie zu effizienten Heiztechniken, die Ihre Energiekosten senken und gleichzeitig den Komfort in Ihrem Zuhause erhöhen.",
  },
  {
    icon: Wind,
    name: "Lüftung",
    title: "Lüftungstechnik – Frische Luft für Ihr Zuhause",
    text:
      "Unsere Lüftungssysteme sorgen für ein gesundes Raumklima und verbessern die Luftqualität in Ihrem Zuhause. Wir bieten Lösungen, die sowohl energieeffizient als auch komfortabel sind.",
  },
  {
    icon: Wrench,
    name: "Installateur",
    title: "Installationsservice – Fachgerechte Ausführung",
    text:
      "Verlassen Sie sich auf unseren erfahrenen Installationsservice für Ihre Heizungs-, Sanitär- und Lüftungsanlagen. Wir kümmern uns um alles – schnell, zuverlässig und professionell.",
  },
  {
    icon: ShowerHead,
    name: "Haustechnik",
    title: "Haustechnik – Effizienz und Nachhaltigkeit vereint",
    text:
      "Optimieren Sie Ihre Haustechnik mit unseren maßgeschneiderten Lösungen. Wir sorgen für mehr Komfort, Energieeffizienz und Nachhaltigkeit in Ihrem Zuhause.",
  },
  {
    icon: Briefcase,
    name: "Kundendienst",
    title: "Wartung & Kundendienst – Zuverlässig und schnell",
    text:
      "Mit unserem Wartungs- und Kundendienst garantieren wir die einwandfreie Funktion Ihrer Systeme. Wir bieten regelmäßige Inspektionen, Reparaturen und schnelle Hilfe bei Störungen.",
  },
];

function Services() {
  return (
    <section id="leistungen" className="section-pad bg-background">
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={i * 70}>
              <article className="flex h-full flex-col border border-border bg-card p-10 shadow-elevated sm:p-12">
                <div className="flex items-center gap-6">
                  <s.icon
                    className="h-16 w-16 shrink-0 text-primary"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-3xl font-bold text-copper">{s.name}</h3>
                    <div className="mt-3 h-px w-28 bg-primary" />
                    <p className="mt-4 text-xl font-bold leading-snug text-primary">
                      {s.title}
                    </p>
                  </div>
                </div>
                <p className="mt-7 text-base leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
                <a
                  href="/kontakt"
                  className="mt-8 inline-flex w-fit items-center rounded-md bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition hover:opacity-90"
                >
                  Mehr Erfahren
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="ueber-uns" className="section-pad bg-secondary/40">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        <Reveal>
          <div className="relative">
            <img
              src={aboutTeam}
              alt="Persönliche Beratung bei der R. Haas GmbH – Heizung & Sanitär"
              loading="lazy"
              width={1024}
              height={1024}
              className="w-full rounded-3xl object-cover shadow-elevated"
            />
            <div className="absolute -bottom-6 -right-4 sm:-right-6 hidden sm:flex card-soft items-center gap-3 px-5 py-4 bg-card">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-copper/15 text-copper">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">Meisterbetrieb</div>
                <div className="text-xs text-muted-foreground">SHK-Innungsmitglied</div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] uppercase text-copper">
              Über uns
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground">
              Ein Familienbetrieb, der sein Handwerk versteht
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Seit 2010 stehen Armin und Rudolf Haas mit ihrem Namen für ehrliche
              Handwerksarbeit in und um Wartenberg. Als eingetragener Meisterbetrieb und
              Mitglied der SHK-Innung verbinden wir solides Können mit moderner Technik.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Bei uns sind Sie keine Nummer – Sie sprechen direkt mit den Menschen, die auch
              bei Ihnen vor Ort arbeiten. Das schafft Vertrauen, kurze Wege und Ergebnisse,
              auf die man sich verlassen kann.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/kontakt" className="btn-primary">
                Projekt besprechen <ArrowRight className="h-4 w-4" />
              </a>
              <a href={TEL_HREF} className="btn-ghost">
                <Phone className="h-4 w-4" /> {TEL_DISPLAY}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const TRUST = [
  { icon: Award, title: "Meisterbetrieb", text: "Geprüfte Qualität nach höchsten Handwerksstandards." },
  { icon: Users, title: "Persönlich & familiär", text: "Feste Ansprechpartner, die Ihren Auftrag von Anfang bis Ende begleiten." },
  { icon: HomeIcon, title: "Regional verwurzelt", text: "Schnell für Sie da in Wartenberg und im gesamten Landkreis Erding." },
  { icon: BadgeCheck, title: "SHK-Innungsmitglied", text: "Mitglied im Fachhandwerk – immer auf dem aktuellen Stand der Technik." },
];

function Trust() {
  return (
    <section className="section-pad relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-[0.12] pointer-events-none">
        <img src={trustImg} alt="" aria-hidden className="h-full w-full object-cover" />
      </div>
      <div className="container-page relative">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.18em] uppercase text-copper">
              Vertrauen
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold">
              Warum Kunden uns vertrauen
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((t, i) => (
            <Reveal key={t.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.04] p-6 backdrop-blur-sm transition hover:bg-primary-foreground/[0.08]">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-copper text-copper-foreground">
                  <t.icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-lg font-bold">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                  {t.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Trust />
      </main>
      <Footer />
    </div>
  );
}
