import { CONTACT, NAV, OWNER, SERVICES } from "../data/site.js";
import Flag from "./Flag.jsx";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-sm text-white/60">
      <div className="flag-stripe h-1" aria-hidden="true" />
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <img src="images/logo-blanco.png" alt="Tecni Jiménez — Centro de Equipos Médicos" className="h-20 w-auto" />
          <p className="mt-6 max-w-sm">
            Reparación, mantenimiento y restauración de autoclaves para el sector salud. Dirigido por {OWNER.name}.
          </p>
          <p className="mt-4 flex items-center gap-2 text-white/80"><Flag className="h-3.5 w-auto" /> {CONTACT.coverage}</p>
        </div>
        <FooterCol title="Navegación" className="lg:col-span-2">
          {NAV.map((n) => <a key={n.href} href={n.href} className="hover:text-white">{n.label}</a>)}
        </FooterCol>
        <FooterCol title="Servicios" className="lg:col-span-2">
          {SERVICES.map((s) => <a key={s.id} href="#servicios" className="hover:text-white">{s.title}</a>)}
        </FooterCol>
        <FooterCol title="Contacto" className="lg:col-span-3">
          <span>{CONTACT.phoneLabel}</span>
          <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-white">{CONTACT.email}</a>
          <span>{CONTACT.city}</span>
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs sm:flex-row">
          <span>© {new Date().getFullYear()} Tecni Jiménez · Centro de Equipos Médicos</span>
          <span>Todos los derechos reservados</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }) {
  return (
    <div className={className}>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/40">{title}</p>
      <div className="mt-5 flex flex-col gap-3">{children}</div>
    </div>
  );
}
