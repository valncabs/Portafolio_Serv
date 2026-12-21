import { ArrowRight, Cog, Sparkles, Wrench } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { EXTRAS, SERVICES } from "../data/site.js";

const ICONS = { reparacion: Wrench, mantenimiento: Cog, restauracion: Sparkles };

export default function Services() {
  return (
    <section id="servicios" className="bg-paper py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          number="02"
          label="Servicios"
          title="Servicio integral para equipos de esterilización."
          text="Tres líneas de servicio que cubren todo el ciclo de vida del autoclave: desde su operación diaria hasta su restauración completa."
        />

        <Reveal className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.id];
            return (
              <article key={s.id} className="group relative flex flex-col bg-white p-8 lg:p-10">
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-500 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-start justify-between">
                  <Icon className="size-8 text-navy-800" strokeWidth={1.4} />
                  <span className="font-mono text-xs text-muted">{s.number}</span>
                </div>
                <h3 className="mt-8 text-2xl">{s.title}</h3>
                <p className="mt-3 text-muted">{s.description}</p>
                <ul className="mt-7 space-y-2.5 border-t border-line pt-6 text-sm">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[0.55rem] size-1.5 shrink-0 bg-brand-500" />
                      <span className="text-navy-800">{item}</span>
                    </li>
                  ))}
                </ul>
                <a href={s.id === "restauracion" ? "#restauracion" : "#contacto"} className="link-underline mt-auto self-start pt-8 text-sm">
                  {s.id === "restauracion" ? "Ver proceso de restauración" : "Solicitar servicio"}
                  <ArrowRight className="size-4" />
                </a>
              </article>
            );
          })}
        </Reveal>

        <Reveal className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {EXTRAS.map((e) => (
            <div key={e.title} className="border-l-2 border-navy-800/15 pl-5">
              <h3 className="text-base">{e.title}</h3>
              <p className="mt-1 text-sm text-muted">{e.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
