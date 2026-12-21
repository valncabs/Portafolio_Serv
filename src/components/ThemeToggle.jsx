import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/** Botón para alternar entre modo claro y oscuro (se recuerda en el navegador) */
export default function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0b1526" : "#ffffff");
  }, [dark]);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    try { localStorage.setItem("tema", next ? "oscuro" : "claro"); } catch {}
  };

  const Icon = dark ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
      className={`grid size-10 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-sun hover:text-sun-ink ${className}`}
    >
      <Icon className="size-[1.1rem]" />
    </button>
  );
}
