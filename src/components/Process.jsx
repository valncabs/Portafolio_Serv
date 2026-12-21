import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { PROCESS } from "../data/site.js";

export default function Process() {
  return (
    <section id="proceso" className="py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          number="04"
          label="Metodología"
          title="Un proceso claro, de la solicitud a la entrega."
          text="Cada servicio sigue las mismas etapas, para que siempre sepas qué se está haciendo con tu equipo y por qué."
        />

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="relative">
              <div className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ink-soft/20 font-mono text-sm text-ink-soft">
                  {i + 1}
                </span>
                {i < PROCESS.length - 1 && <span className="hidden h-px flex-1 bg-line lg:block" />}
              </div>
              <h3 className="mt-6 text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
