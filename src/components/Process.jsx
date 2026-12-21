import { ClipboardCheck, FileText, MessageSquare, Search } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { PROCESS } from "../data/site.js";

/* Íconos de cada etapa, en el mismo orden que PROCESS */
const ICONS = [MessageSquare, Search, FileText, ClipboardCheck];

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

        <Reveal as="ol" className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => {
            const Icon = ICONS[i] ?? ClipboardCheck;
            return (
              <li key={p.title} className="group relative flex flex-col bg-surface p-7 lg:p-8">
                <span className="flag-stripe absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-start justify-between">
                  <Icon className="size-7 text-ink-soft" strokeWidth={1.4} />
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
