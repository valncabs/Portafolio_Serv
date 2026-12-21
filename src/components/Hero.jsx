import { motion } from "motion/react";
import { ArrowRight, BadgeCheck, Cog, Sparkles, Wrench } from "lucide-react";
import Flag from "./Flag.jsx";
import { CONTACT, OWNER } from "../data/site.js";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const PILLS = [
  { icon: Wrench, label: "Reparación", color: "text-flag-red-ink" },
  { icon: Cog, label: "Mantenimiento", color: "text-brand-500" },
  { icon: Sparkles, label: "Restauración", color: "text-sun-ink" },
];

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-surface pt-[4.75rem] md:pt-[7.25rem]">
      {/* Fondo: cuadrícula técnica muy sutil y un brillo de color detrás de la foto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-24 size-[34rem] rounded-full bg-brand-500/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute right-40 top-[28rem] size-[22rem] rounded-full bg-sun/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-[36rem] size-[18rem] rounded-full bg-flag-red/20 blur-3xl dark:bg-flag-red/30" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 size-[16rem] rounded-full bg-flag-red/10 blur-3xl dark:bg-flag-red/15" />

      <div className="container-x relative grid items-center gap-14 py-14 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pl-2.5 pr-4 text-sm font-medium text-ink backdrop-blur"
          >
            <Flag className="h-4 w-auto" /> <span className="whitespace-nowrap">{CONTACT.coverage}</span>
            <span className="hidden whitespace-nowrap text-muted min-[480px]:inline">· Sede en Barranquilla</span>
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-7 text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] min-[400px]:text-5xl sm:text-6xl lg:text-[4.1rem]"
          >
            Tu autoclave,{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">como nuevo.</span>
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
                className="absolute inset-x-[-0.08em] bottom-[0.08em] h-[0.32em] origin-left rounded-sm bg-sun/80 dark:bottom-[-0.02em] dark:h-[0.1em] dark:bg-sun"
              />
            </span>
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-lg text-muted">
            Reparación, mantenimiento y restauración de autoclaves para clínicas, consultorios y laboratorios.
            Cada equipo se entrega probado en presión, temperatura y ciclos completos.
          </motion.p>

          <motion.ul {...fade(0.22)} className="mt-7 flex flex-wrap gap-2">
            {PILLS.map(({ icon: Icon, label, color }) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm font-medium text-ink">
                <Icon className={`size-4 ${color}`} strokeWidth={2} /> {label}
              </li>
            ))}
          </motion.ul>

          <motion.div {...fade(0.28)} className="mt-9 flex flex-wrap gap-3">
            <a href="#contacto" className="btn btn-accent group">
              Solicitar cotización <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a href="#trabajos" className="btn btn-outline">Ver trabajos</a>
          </motion.div>
        </div>

        {/* Foto de Juan Bautista en el laboratorio, con dos tarjetas flotantes */}
        <motion.figure
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-[28rem] lg:justify-self-end"
        >
          <div className="overflow-hidden rounded-[1.25rem] border border-line bg-tile shadow-2xl shadow-navy-950/15">
            <img
              src="images/inicio.jpeg"
              alt={`${OWNER.name} revisando equipos en un laboratorio`}
              className="aspect-[4/5] w-full object-cover"
              fetchPriority="high"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-xl border border-line bg-surface/90 py-3 pl-3 pr-5 shadow-xl shadow-navy-950/10 backdrop-blur sm:-left-10"
          >
            <span className="grid size-10 place-items-center rounded-lg bg-sun text-navy-950">
              <Wrench className="size-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-ink">{OWNER.shortName} Jiménez</span>
              <span className="block text-xs text-muted">Especialista en autoclaves</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="absolute -right-2 top-6 flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-2 text-xs font-semibold text-ink shadow-lg shadow-navy-950/10 backdrop-blur sm:-right-6"
          >
            <BadgeCheck className="size-4 text-emerald-500" /> Diagnóstico experto
          </motion.div>
        </motion.figure>
      </div>
    </section>
  );
}
