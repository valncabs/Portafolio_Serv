import { useState } from "react";
import { ArrowRight, Clock, Mail, MapPin, Phone, Truck } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { CONTACT, waLink } from "../data/site.js";

const SERVICES = ["Reparación", "Mantenimiento", "Restauración", "Instalación / Calibración", "Otro"];

export default function Contact() {
  const [error, setError] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!data.nombre?.trim() || !data.servicio || !data.mensaje?.trim()) {
      setError("Completa tu nombre, el servicio requerido y la descripción del equipo.");
      return;
    }
    setError("");
    // Mensaje con formato de WhatsApp (*negrita*, _cursiva_) y secciones separadas
    const text = [
      "*SOLICITUD DE COTIZACIÓN*",
      "Tecni Jiménez · Autoclaves",
      "",
      "Hola, quisiera cotizar un servicio para mi equipo.",
      "",
      `👤 *Nombre:* ${data.nombre.trim()}`,
      data.empresa?.trim() ? `🏥 *Institución:* ${data.empresa.trim()}` : null,
      `🔧 *Servicio:* ${data.servicio}`,
      "",
      "📝 *Descripción del equipo:*",
      data.mensaje.trim(),
      "",
      "_Enviado desde el sitio web_",
    ].filter((line) => line !== null).join("\n");
    window.open(waLink(text), "_blank", "noopener");
  };

  const info = [
    { icon: Phone, label: "Teléfono / WhatsApp", value: CONTACT.phoneLabel, href: waLink() },
    { icon: Mail, label: "Correo electrónico", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: MapPin, label: "Ubicación", value: CONTACT.city },
    { icon: Truck, label: "Cobertura", value: CONTACT.coverage },
    { icon: Clock, label: "Horario de atención", value: CONTACT.hours },
  ];

  return (
    <section id="contacto" className="border-t border-line bg-paper py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="label">
            <span className="label-num">06</span>
            <span className="h-px w-8 bg-ink-soft/20" />
            Contacto
          </p>
          <h2 className="mt-5 text-3xl leading-[1.15] sm:text-4xl lg:text-[2.6rem]">Hablemos de tu equipo.</h2>
          <p className="mt-5 text-muted">
            Cuéntanos qué necesitas y recibirás una respuesta con el diagnóstico inicial y una cotización clara.
          </p>

          <ul className="mt-10 border-t border-line">
            {info.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4 border-b border-line py-5">
                <Icon className="mt-0.5 size-5 shrink-0 text-brand-500" strokeWidth={1.6} />
                <div className="min-w-0">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{label}</p>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="link-underline mt-1 break-all">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 font-semibold text-ink-soft">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <form onSubmit={onSubmit} noValidate className="rounded-[6px] border border-line bg-surface p-7 sm:p-10">
            <h3 className="text-xl">Solicitud de cotización</h3>
            <p className="mt-1 text-sm text-muted">Al enviar, se abrirá WhatsApp con tu solicitud lista para enviar.</p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Nombre *"><input name="nombre" autoComplete="name" className="field" /></Field>
              <Field label="Institución"><input name="empresa" autoComplete="organization" className="field" /></Field>
            </div>
            <Field label="Servicio requerido *" className="mt-5">
              <select name="servicio" defaultValue="" className="field">
                <option value="" disabled>Selecciona una opción</option>
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Descripción del equipo *" className="mt-5">
              <textarea name="mensaje" rows={5} placeholder="Marca, modelo, capacidad y falla o necesidad…" className="field resize-none" />
            </Field>

            {error && <p role="alert" className="mt-4 border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

            <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-xs text-muted">* Campos obligatorios</p>
              <button type="submit" className="btn btn-primary group w-full sm:w-auto">
                Enviar solicitud <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium text-ink-soft">{label}</span>
      {children}
    </label>
  );
}
