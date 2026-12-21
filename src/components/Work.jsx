import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cog, Sparkles, Wrench, X } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { CATEGORIES, WORKS } from "../data/site.js";

const FILTERS = [["todos", "Todos"], ...Object.entries(CATEGORIES)];
const ICONS = { reparacion: Wrench, mantenimiento: Cog, restauracion: Sparkles };
const CAT_COLOR = { reparacion: "text-flag-red-ink", mantenimiento: "text-brand-500", restauracion: "text-sun-ink" };

export default function Work() {
  const [filter, setFilter] = useState("todos");
  const [active, setActive] = useState(null);
  const list = filter === "todos" ? WORKS : WORKS.filter((w) => w.category === filter);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="trabajos" className="bg-paper py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          number="05"
          label="Portafolio"
          title="Trabajos realizados."
          text="Una selección de reparaciones, mantenimientos y equipos restaurados para clientes del sector salud."
        />

        <Reveal className="mt-12 border-b border-line">
          <div role="tablist" aria-label="Filtrar trabajos" className="-mb-px flex gap-8 overflow-x-auto">
            {FILTERS.map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`relative whitespace-nowrap pb-4 text-sm font-medium transition-colors ${filter === key ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {label}
                {filter === key && (
                  <motion.span layoutId="work-tab" className="absolute inset-x-0 bottom-0 h-[2px] bg-sun" transition={{ duration: 0.3, ease: "easeOut" }} />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((w) => (
              <motion.article
                layout
                key={w.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <button onClick={() => setActive(w)} className="block w-full overflow-hidden rounded-[6px] text-left" aria-label={`Ampliar: ${w.title}`}>
                  <div className="aspect-[4/5] overflow-hidden bg-tile">
                    <WorkMedia work={w} className="transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                  </div>
                </button>
                <p className={`mt-5 font-mono text-xs uppercase tracking-[0.12em] ${CAT_COLOR[w.category]}`}>{CATEGORIES[w.category]}</p>
                <h3 className="mt-2 text-lg">{w.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{w.text}</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] grid place-items-center bg-navy-950/80 p-3 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <motion.figure
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[6px] bg-surface"
            >
              <div className="min-h-0 flex-1 bg-navy-950"><WorkMedia work={active} fit="contain" className="max-h-[70dvh]" /></div>
              <figcaption className="p-6">
                <p className={`font-mono text-xs uppercase tracking-[0.12em] ${CAT_COLOR[active.category]}`}>{CATEGORIES[active.category]}</p>
                <h3 className="mt-2 text-xl">{active.title}</h3>
                <p className="mt-1 text-muted">{active.text}</p>
              </figcaption>
              <button onClick={() => setActive(null)} aria-label="Cerrar" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-surface text-ink shadow">
                <X className="size-5" />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/** Foto del trabajo; si no existe, un marcador neutro */
function WorkMedia({ work, className = "", fit = "cover" }) {
  const [failed, setFailed] = useState(!work.image);
  const Icon = ICONS[work.category];

  if (!failed) {
    return <img src={work.image} alt={work.title} loading="lazy" onError={() => setFailed(true)} className={`size-full ${fit === "contain" ? "object-contain" : "object-cover"} ${className}`} />;
  }
  return (
    <div
      className={`grid size-full place-items-center bg-tile ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(31,51,88,0.045) 0 1px, transparent 1px 14px)" }}
    >
      <Icon className="size-12 text-ink-soft/25" strokeWidth={1.1} />
    </div>
  );
}
