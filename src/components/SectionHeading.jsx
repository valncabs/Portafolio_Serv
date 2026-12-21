import Reveal from "./Reveal.jsx";

/** Encabezado de sección: etiqueta numerada + título, con texto opcional a la derecha */
export default function SectionHeading({ number, label, title, text, light = false }) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className="label">
          <span className={light ? "text-white/40" : "label-num"}>{number}</span>
          <span className={`h-px w-8 ${light ? "bg-white/25" : "bg-ink-soft/20"}`} />
          <span className={light ? "text-[#6cc0f2]" : ""}>{label}</span>
        </p>
        <h2 className={`mt-5 text-3xl leading-[1.15] sm:text-4xl lg:text-[2.6rem] ${light ? "text-white" : ""}`}>{title}</h2>
      </div>
      {text && (
        <p className={`lg:col-span-5 lg:pb-1 ${light ? "text-white/65" : "text-muted"}`}>{text}</p>
      )}
    </Reveal>
  );
}
