import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal.jsx";
import { FAQ } from "../data/site.js";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="preguntas" className="py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="label">
            <span className="label-num">06</span>
            <span className="h-px w-8 bg-navy-800/20" />
            Preguntas frecuentes
          </p>
          <h2 className="mt-5 text-3xl leading-[1.15] sm:text-4xl">Resolvemos tus dudas.</h2>
          <p className="mt-4 text-muted">Si tu pregunta no está aquí, escríbenos y te respondemos directamente.</p>
          <a href="#contacto" className="btn btn-outline mt-8">Contactar</a>
        </Reveal>

        <Reveal delay={0.08} className="border-t border-line lg:col-span-8">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-line">
                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="font-display text-[1.05rem] font-medium text-navy-900">{item.q}</span>
                  <span className="relative size-4 shrink-0" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-navy-800" />
                    <span className={`absolute left-1/2 top-0 h-4 w-px bg-navy-800 transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
