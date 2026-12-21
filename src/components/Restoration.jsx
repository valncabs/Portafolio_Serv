import { ArrowRight, CheckCircle2, Gauge, PackageCheck, Search, Sparkles, Wrench } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { BUILD_STEPS, SPECS } from "../data/site.js";

/* Íconos de cada etapa, en el mismo orden que BUILD_STEPS */
const ICONS = [Search, Wrench, Sparkles, Gauge, PackageCheck];

export default function Restoration() {
  return (
    <section id="restauracion" className="bg-navy-900 py-24 text-white lg:py-32">
      <div className="container-x">
        <SectionHeading
          light
          number="03"
          label="Restauración"
          title="Autoclaves usados que vuelven a funcionar como nuevos."
          text="En lugar de comprar un equipo nuevo, tu autoclave se desarma, se recupera pieza por pieza y se actualiza, con pruebas completas antes de la entrega."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ficha técnica */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/50">Qué incluye la restauración</p>
            <dl className="mt-5 border-t border-white/15">
              {SPECS.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-white/15 py-4 text-sm">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6cc0f2]">{k}</dt>
                  <dd className="text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
            <a href="#contacto" className="btn btn-accent mt-9">
              Cotizar restauración <ArrowRight className="size-4" />
            </a>
          </Reveal>

          {/* etapas: tarjetas con el mismo estilo de los servicios */}
          <Reveal as="ol" className="grid gap-px self-start overflow-hidden rounded-[6px] border border-white/15 bg-white/15 sm:grid-cols-2 lg:col-span-7">
            {BUILD_STEPS.map((step, i) => {
              const Icon = ICONS[i] ?? CheckCircle2;
              return (
                <li key={step.title} className={`group relative flex flex-col bg-navy-900 p-7 ${i === BUILD_STEPS.length - 1 && BUILD_STEPS.length % 2 ? "sm:col-span-2" : ""}`}>
                  <span className="flag-stripe absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="flex items-start justify-between">
                    <Icon className="size-7 text-[#6cc0f2]" strokeWidth={1.4} />
                    <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{step.text}</p>
                </li>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
