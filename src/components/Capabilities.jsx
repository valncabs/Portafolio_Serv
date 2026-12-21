import Reveal from "./Reveal.jsx";
import { CAPABILITIES } from "../data/site.js";

export default function Capabilities() {
  return (
    <section aria-label="Capacidades" className="border-y border-line bg-paper">
      {/* Celular: tarjetas con el mismo formato que las "Habilidades" del perfil */}
      <Reveal className="container-x py-10 sm:hidden">
        <div className="grid gap-px overflow-hidden rounded-[6px] border border-line bg-line">
          {CAPABILITIES.map((c, i) => (
            <div key={c.title} className="bg-surface p-5">
              <h3 className="flex items-baseline gap-3 text-base">
                <span className="font-mono text-xs font-normal text-brand-500">0{i + 1}</span>
                {c.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Tablet y PC: columnas separadas por líneas */}
      <div className="container-x hidden sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {CAPABILITIES.map((c, i) => (
          <Reveal
            key={c.title}
            delay={i * 0.06}
            className={`border-line py-8 sm:px-6 lg:py-10 ${i % 2 ? "sm:border-l" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} ${i === 0 ? "sm:pl-0" : ""}`}
          >
            <span className="font-mono text-xs text-brand-500">0{i + 1}</span>
            <h3 className="mt-3 text-[0.95rem] leading-snug">{c.title}</h3>
            <p className="mt-1.5 text-sm text-muted">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
