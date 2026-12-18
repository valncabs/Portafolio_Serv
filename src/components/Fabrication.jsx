import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { BUILD_STEPS, SPECS } from "../data/site.js";

export default function Fabrication() {
  return (
    <section id="fabricacion" className="bg-navy-900 py-24 text-white lg:py-32">
      <div className="container-x">
        <SectionHeading
          light
          number="03"
          label="Fabricación"
          title="Autoclaves diseñados y construidos a la medida."
          text="Cuando un equipo comercial no se ajusta al espacio, al volumen de trabajo o al presupuesto, se diseña y fabrica desde cero, con pruebas completas antes de la entrega."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ficha técnica */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/50">Ficha técnica general</p>
            <dl className="mt-5 border-t border-white/15">
              {SPECS.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-white/15 py-4 text-sm">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6cc0f2]">{k}</dt>
                  <dd className="text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
            <a href="#contacto" className="btn btn-accent mt-9">
              Cotizar fabricación <ArrowRight className="size-4" />
            </a>
          </Reveal>

          {/* etapas */}
          <ol className="lg:col-span-7">
            {BUILD_STEPS.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={i * 0.06}
                className="group grid grid-cols-[3.5rem_1fr] gap-4 border-t border-white/15 py-6 last:border-b sm:grid-cols-[4.5rem_10rem_1fr] sm:items-baseline"
              >
                <span className="font-mono text-sm text-white/40 transition-colors group-hover:text-[#6cc0f2]">0{i + 1}</span>
                <h3 className="text-lg text-white">{step.title}</h3>
                <p className="col-start-2 text-sm text-white/60 sm:col-start-3">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
