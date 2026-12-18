import Reveal from "./Reveal.jsx";
import { CAPABILITIES } from "../data/site.js";

export default function Capabilities() {
  return (
    <section aria-label="Capacidades" className="border-y border-line bg-paper">
      <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4">
        {CAPABILITIES.map((c, i) => (
          <Reveal
            key={c.title}
            delay={i * 0.06}
            className={`border-line py-8 sm:px-6 lg:py-10 ${i > 0 ? "border-t sm:border-t-0" : ""} ${i % 2 ? "sm:border-l" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} ${i === 0 ? "sm:pl-0" : ""}`}
          >
            <span className="font-mono text-xs text-brand-500">0{i + 1}</span>
            <h3 className="mt-3 text-[0.95rem] leading-snug">{c.title}</h3>
            <p className="mt-1.5 text-sm text-muted">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
