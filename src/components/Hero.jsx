import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Blueprint from "./Blueprint.jsx";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] },
});

export default function Hero() {
  return (
    <section id="inicio" className="bg-white pt-[4.5rem] md:pt-[7rem]">
      <div className="container-x grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <motion.p {...fade(0)} className="label">
            <span className="h-px w-8 bg-brand-500" /> Servicio técnico especializado
          </motion.p>

          <motion.h1 {...fade(0.08)} className="mt-6 text-[2.1rem] leading-[1.08] min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[3.4rem]">
            Reparación, mantenimiento y restauración de autoclaves.
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-lg text-muted">
            Soluciones técnicas para que los equipos de esterilización de clínicas, consultorios y laboratorios
            operen de forma segura y continua — desde el diagnóstico de una falla hasta la restauración completa de un equipo.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap gap-3">
            <a href="#contacto" className="btn btn-primary group">
              Solicitar cotización <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a href="#servicios" className="btn btn-outline">Ver servicios</a>
          </motion.div>

          <motion.dl {...fade(0.32)} className="mt-12 hidden max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6 sm:grid">
            {[
              ["Reparación", "Fallas eléctricas y mecánicas"],
              ["Mantenimiento", "Preventivo y correctivo"],
              ["Restauración", "Equipos como nuevos"],
            ].map(([t, d], i) => (
              <div key={t} className={i ? "pl-4 sm:pl-5" : "pr-4"}>
                <dt className="font-display text-sm font-semibold text-navy-900">{t}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-[0.8rem]">{d}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none"
        >
          <div className="blueprint-grid relative overflow-hidden rounded-[6px] bg-navy-800 p-6 sm:p-10">
            <Blueprint />
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
