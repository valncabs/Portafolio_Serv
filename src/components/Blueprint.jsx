import { motion } from "motion/react";

/** Plano técnico de un autoclave que se dibuja una sola vez al cargar */
const draw = (delay = 0, duration = 1.4) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { delay, duration, ease: "easeInOut" }, opacity: { delay, duration: 0.01 } },
});
const appear = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { delay, duration: 0.6 },
});

const S = { fill: "none", stroke: "rgba(255,255,255,0.85)", strokeWidth: 1.4 };
const D = { fill: "none", stroke: "#6cc0f2", strokeWidth: 1 };
const T = { fill: "#6cc0f2", fontFamily: "IBM Plex Mono, monospace", fontSize: 10, letterSpacing: "0.08em" };

const bolts = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return [200 + Math.cos(a) * 93, 210 + Math.sin(a) * 93];
});

export default function Blueprint() {
  return (
    <svg viewBox="0 0 560 450" className="h-auto w-full" role="img" aria-label="Plano técnico de un autoclave horizontal, vista frontal">
      {/* cuerpo */}
      <motion.rect x="70" y="80" width="340" height="270" rx="8" {...S} {...draw(0.1)} />
      <motion.line x1="70" y1="102" x2="410" y2="102" {...S} strokeOpacity=".5" {...draw(0.4, 0.8)} />
      {/* patas */}
      <motion.path d="M95 350 v18 h40 v-18 M345 350 v18 h40 v-18" {...S} {...draw(0.9, 0.6)} />
      {/* puerta */}
      <motion.circle cx="200" cy="210" r="108" {...S} {...draw(0.5)} />
      <motion.circle cx="200" cy="210" r="84" {...S} {...draw(0.7)} />
      {bolts.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r="3.5" {...S} {...draw(1.2 + i * 0.04, 0.3)} />
      ))}
      {/* volante */}
      <motion.circle cx="200" cy="210" r="20" {...S} {...draw(1.1, 0.6)} />
      <motion.path d="M200 150 v40 M200 230 v40 M140 210 h40 M220 210 h40" {...S} {...draw(1.2, 0.6)} />
      <motion.circle cx="200" cy="210" r="5" {...S} {...draw(1.3, 0.3)} />
      {/* panel de control */}
      <motion.rect x="330" y="118" width="62" height="214" rx="4" {...S} {...draw(0.8)} />
      <motion.rect x="340" y="130" width="42" height="28" rx="2" {...S} {...draw(1.2, 0.6)} />
      <motion.circle cx="361" cy="196" r="17" {...S} {...draw(1.3, 0.7)} />
      <motion.path d="M361 196 L371 186" {...S} {...draw(1.8, 0.3)} />
      <motion.circle cx="349" cy="240" r="5" {...S} {...draw(1.5, 0.3)} />
      <motion.circle cx="361" cy="240" r="5" {...S} {...draw(1.55, 0.3)} />
      <motion.circle cx="373" cy="240" r="5" {...S} {...draw(1.6, 0.3)} />
      <motion.path d="M342 268 h38 M342 284 h38 M342 300 h38" {...S} strokeOpacity=".6" {...draw(1.6, 0.5)} />
      {/* válvula de seguridad */}
      <motion.path d="M300 80 v-22 M290 58 h20 M294 58 v-10 h12 v10" {...S} {...draw(1.0, 0.6)} />

      {/* cotas */}
      <motion.g {...appear(2)}>
        <path d="M70 392 h340 M70 386 v12 M410 386 v12" {...D} />
        <text x="240" y="410" textAnchor="middle" {...T}>ANCHO</text>
        <path d="M448 80 v270 M442 80 h12 M442 350 h12" {...D} />
        <text x="462" y="219" {...T} transform="rotate(90 462 219)" textAnchor="middle">ALTO</text>
      </motion.g>

      {/* llamadas */}
      <motion.g {...appear(2.2)}>
        <path d="M300 48 L330 28 h60" {...D} />
        <text x="336" y="22" {...T}>VÁLVULA DE SEGURIDAD</text>
        <path d="M378 196 L470 150 h40" {...D} />
        <circle cx="378" cy="196" r="2" fill="#6cc0f2" />
        <text x="470" y="144" {...T}>MANÓMETRO</text>
        <path d="M130 150 L60 60 h-30" {...D} />
        <circle cx="130" cy="150" r="2" fill="#6cc0f2" />
        <text x="30" y="54" {...T}>CÁMARA</text>
      </motion.g>

      {/* rótulo */}
      <motion.g {...appear(2.4)}>
        <rect x="380" y="420" width="170" height="26" fill="none" stroke="rgba(255,255,255,0.25)" />
        <text x="390" y="437" {...T} fill="rgba(255,255,255,0.6)">FIG. 01 · VISTA FRONTAL</text>
      </motion.g>
    </svg>
  );
}
