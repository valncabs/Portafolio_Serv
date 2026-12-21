import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Clock, Mail, Menu, Phone, X } from "lucide-react";
import { CONTACT, NAV } from "../data/site.js";
import ThemeToggle from "./ThemeToggle.jsx";
import Flag from "./Flag.jsx";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Barra tricolor que se llena (o retrocede) según el avance del scroll
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const clip = useTransform(progress, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="relative h-1 bg-navy-950" aria-hidden="true">
        <motion.div className="flag-stripe absolute inset-0" style={{ clipPath: clip }} />
      </div>
      {/* Barra superior */}
      <div className={`hidden overflow-hidden bg-navy-950 text-xs text-white/70 transition-all duration-300 md:block ${scrolled ? "h-0" : "h-10"}`}>
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Phone className="size-3.5" /> {CONTACT.phoneLabel}</span>
            <span className="hidden items-center gap-2 lg:flex"><Mail className="size-3.5" /> {CONTACT.email}</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Flag className="h-3 w-auto" /> {CONTACT.coverage}</span>
            <span className="hidden items-center gap-2 lg:flex"><Clock className="size-3.5" /> {CONTACT.hours}</span>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <div className={`border-b bg-surface transition-shadow duration-300 ${scrolled ? "border-line shadow-[0_1px_12px_rgba(13,26,51,0.06)]" : "border-line"}`}>
        <div className="container-x flex h-[4.5rem] items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Tecni Jiménez, ir al inicio">
            <img src="images/emblema.png" alt="" className="h-9 w-auto dark:hidden" />
            <img src="images/emblema-blanco.png" alt="" className="hidden h-9 w-auto dark:block" />
            <span className="leading-none">
              <span className="block font-display text-[0.95rem] font-bold sm:text-[1.05rem] tracking-[0.14em] text-ink-soft">TECNI JIMÉNEZ</span>
              <span className="mt-1 block text-[0.55rem] sm:text-[0.6rem] font-medium uppercase tracking-[0.26em] text-muted">Centro de Equipos Médicos</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Navegación principal">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="link-underline text-sm font-medium! text-ink-soft/80">
                {item.label}
              </a>
            ))}
            <ThemeToggle />
            <a href="#contacto" className="btn btn-primary py-3!">Solicitar cotización</a>
          </nav>

          <div className="flex items-center gap-1 xl:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center text-ink-soft"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-line bg-surface xl:hidden"
              aria-label="Navegación móvil"
            >
              <div className="container-x flex max-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto py-4">
                {NAV.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-line py-3.5 font-medium text-ink">
                    {item.label}
                  </a>
                ))}
                <a href="#contacto" onClick={() => setOpen(false)} className="btn btn-primary mt-5">Solicitar cotización</a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
