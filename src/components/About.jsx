import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { OWNER, SECTORS, SKILLS } from "../data/site.js";

export default function About() {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <section id="nosotros" className="py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-navy-800">
              {hasPhoto ? (
                <img src={OWNER.photo} alt={OWNER.name} onError={() => setHasPhoto(false)} className="size-full object-cover object-[center_15%]" />
              ) : (
                <div className="blueprint-grid grid size-full place-items-center">
                  <img src="images/emblema-blanco.png" alt="" className="w-1/2 max-w-56 opacity-90" />
                </div>
              )}
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-4">
              <span className="font-display font-semibold text-navy-900">{OWNER.name}</span>
              <span className="text-right font-mono text-xs text-muted">{OWNER.role}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-4">
          <Reveal>
            <p className="label">
              <span className="label-num">01</span>
              <span className="h-px w-8 bg-navy-800/20" />
              Quién soy
            </p>
            <h2 className="mt-5 text-3xl leading-[1.15] sm:text-4xl lg:text-[2.6rem]">
              Manos expertas que devuelven la vida a los autoclaves.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="mt-7 space-y-4 text-muted">
            <p>
              Soy <strong className="font-semibold text-navy-900">{OWNER.name}</strong>, fundador de Tecni Jiménez.
              Mi oficio es entender cómo funciona cada parte de un autoclave: lo diagnostico, lo reparo y, cuando otros
              lo dan por perdido, lo restauro hasta dejarlo operando como nuevo.
            </p>
            <p>
              Sé que de este equipo depende la bioseguridad de pacientes y personal, por eso cada trabajo termina con
              pruebas de presión, temperatura y ciclos completos.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Habilidades</p>
            <div className="mt-3 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
              {SKILLS.map((v, i) => (
                <div key={v.title} className="bg-white p-6">
                  <span className="font-mono text-xs text-brand-500">0{i + 1}</span>
                  <h3 className="mt-3 text-base">{v.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{v.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Sectores que atiendo</p>
            <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2 text-sm text-navy-800">
              {SECTORS.map((s) => (
                <li key={s} className="rounded-[4px] border border-line px-3 py-1.5">{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
