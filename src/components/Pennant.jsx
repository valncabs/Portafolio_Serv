import { useId, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const NOTCH = 15; // profundidad del corte en V (px)
const GAP = 3; // distancia entre la línea externa y la interna (px)

/**
 * Contorno del banderín: rectángulo con corte en V a la derecha.
 * `inset` desplaza el contorno hacia adentro (0 = línea externa).
 */
function outline(w, h, inset) {
  const half = h / 2;
  const len = Math.hypot(half, NOTCH);
  // desplazamiento perpendicular de las diagonales del corte
  const ox = (inset * half) / len;
  const oy = (inset * NOTCH) / len;
  const tTop = (inset + oy) / half;
  const xTop = w - ox - NOTCH * tTop;
  const tMid = (half + oy) / half;
  const xMid = w - ox - NOTCH * tMid;
  const i = inset;
  return [
    [i, i],
    [xTop, i],
    [xMid, half],
    [xTop, h - i],
    [i, h - i],
  ]
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");
}

/** Banderín azul marino con doble borde dorado y cola de golondrina */
export default function Pennant({ icon: Icon, title, subtitle, className = "" }) {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  const uid = useId().replace(/:/g, "");

  return (
    <div ref={ref} className={`relative inline-flex items-center gap-2.5 py-2.5 pl-5 pr-10 ${className}`}>
      {w > 0 && (
        <svg aria-hidden="true" className="absolute inset-0 -z-0 overflow-visible drop-shadow-[0_10px_18px_var(--pennant-shadow)]" width={w} height={h}>
          <defs>
            {/* oro pulido: bandas de luz y sombra como metal reflejando */}
            <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0.12" y2="1">
              <stop offset="0" stopColor="#FFFBE3" />
              <stop offset="0.18" stopColor="#FCE89A" />
              <stop offset="0.38" stopColor="#F3D06A" />
              <stop offset="0.52" stopColor="#E2B850" />
              <stop offset="0.64" stopColor="#F6DA84" />
              <stop offset="0.76" stopColor="#FFF2BE" />
              <stop offset="0.9" stopColor="#EDC862" />
              <stop offset="1" stopColor="#D6A843" />
            </linearGradient>
            {/* reflejo suave en la parte izquierda */}
            <radialGradient id={`glow-${uid}`} cx="0.18" cy="0.15" r="0.6">
              <stop offset="0" stopColor="#FFFBE6" stopOpacity="0.55" />
              <stop offset="1" stopColor="#FFFBE6" stopOpacity="0" />
            </radialGradient>
            {/* borde con relieve: claro arriba, oscuro abajo */}
            <linearGradient id={`edge-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFF4C2" />
              <stop offset="0.5" stopColor="#D4A743" />
              <stop offset="1" stopColor="#A57A25" />
            </linearGradient>
            {/* destello diagonal que recorre el banderín */}
            <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <clipPath id={`clip-${uid}`}>
              <polygon points={outline(w, h, 0.5)} />
            </clipPath>
          </defs>
          <polygon points={outline(w, h, 0.5)} fill={`url(#bg-${uid})`} stroke={`url(#edge-${uid})`} strokeWidth="1.2" strokeLinejoin="miter" />
          <polygon points={outline(w, h, 0.5)} fill={`url(#glow-${uid})`} />
          <g clipPath={`url(#clip-${uid})`}>
            <motion.rect
              y={-h}
              width={70}
              height={h * 3}
              fill={`url(#sheen-${uid})`}
              style={{ rotate: 20 }}
              initial={{ x: -110 }}
              animate={{ x: w + 40 }}
              transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.2, delay: 1.4 }}
            />
          </g>
          <polygon points={outline(w, h, 0.5 + GAP)} fill="none" stroke="#A57A25" strokeWidth="0.9" strokeOpacity="0.7" strokeLinejoin="miter" />
        </svg>
      )}
      <Icon className="relative size-3.5 shrink-0 text-[var(--pennant-icon)] drop-shadow-[0_1px_0_rgba(255,246,200,0.55)]" strokeWidth={1.6} />
      <span className="relative leading-[1.2] [text-shadow:0_1px_0_rgba(255,246,200,0.55)]">
        <span className="block font-display text-[0.68rem] font-bold text-[var(--pennant-title)] sm:text-[0.74rem]">{title}</span>
        <span className="block text-[0.58rem] font-light text-[var(--pennant-sub)] sm:text-[0.62rem]">{subtitle}</span>
      </span>
    </div>
  );
}
