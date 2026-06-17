import { useEffect, useRef, useState, type ReactNode } from "react";
import { Phone, Mail } from "lucide-react";

export const TEL_HREF = "tel:+4987622733";
export const TEL_DISPLAY = "08762 / 2733";
export const MAIL = "r.haas-heizung-sanitaer@t-online.de";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(20px)",
        transition: `opacity .8s ease ${delay}ms, transform .8s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="/" className="flex items-baseline gap-1.5">
          <span className="font-display text-xl font-extrabold tracking-tight text-primary">
            R. Haas
          </span>
          <span className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            GmbH
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <a href="/#leistungen" className="hover:text-primary transition-colors">Leistungen</a>
          <a href="/#ueber-uns" className="hover:text-primary transition-colors">Über uns</a>
          <a href="/kontakt" className="hover:text-primary transition-colors">Kontakt</a>
        </nav>

        <div className="flex items-center gap-2">
          <a href={TEL_HREF} className="hidden sm:inline-flex btn-primary !py-2.5 !px-4 text-sm">
            <Phone className="h-4 w-4" />
            <span className="hidden md:inline">{TEL_DISPLAY} anrufen</span>
            <span className="md:hidden">Anrufen</span>
          </a>
          <button
            aria-label="Menü"
            onClick={() => setOpen((s) => !s)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
          >
            <div className="space-y-1">
              <span className="block h-0.5 w-4 bg-foreground" />
              <span className="block h-0.5 w-4 bg-foreground" />
              <span className="block h-0.5 w-4 bg-foreground" />
            </div>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container-page py-4 flex flex-col gap-4 text-sm font-medium">
            <a href="/#leistungen" onClick={() => setOpen(false)}>Leistungen</a>
            <a href="/#ueber-uns" onClick={() => setOpen(false)}>Über uns</a>
            <a href="/kontakt" onClick={() => setOpen(false)}>Kontakt</a>
            <a href={TEL_HREF} className="btn-primary !py-2.5 text-sm">
              <Phone className="h-4 w-4" /> {TEL_DISPLAY}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground/80">
      <div className="container-page py-12 grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <div className="font-display text-lg font-extrabold text-primary-foreground">
            R. Haas GmbH
          </div>
          <p className="mt-2 leading-relaxed">
            Heizungsbau & Sanitärinstallation<br />
            Heimstraße 6 · 85456 Wartenberg
          </p>
        </div>
        <div className="space-y-1">
          <a href={TEL_HREF} className="flex items-center gap-2 hover:text-copper">
            <Phone className="h-4 w-4" /> {TEL_DISPLAY}
          </a>
          <a href={`mailto:${MAIL}`} className="flex items-center gap-2 hover:text-copper break-all">
            <Mail className="h-4 w-4" /> {MAIL}
          </a>
        </div>
        <div className="md:text-right space-x-5">
          <a href="#impressum" className="hover:text-copper">Impressum</a>
          <a href="#datenschutz" className="hover:text-copper">Datenschutz</a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-page py-5 text-xs text-primary-foreground/60">
          © 2026 R. Haas GmbH. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
