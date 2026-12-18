/**
 * ============================================================
 *  DATOS DEL SITIO — edita aquí sin tocar los componentes
 * ============================================================
 */

export const CONTACT = {
  // ⚠️ REEMPLAZAR con los datos reales de Juan Bautista
  // WhatsApp: solo números, con indicativo de país (ej. Colombia 57 + número)
  whatsapp: "570000000000",
  phoneLabel: "+57 000 000 0000",
  email: "contacto@tecnijimenez.com",
  city: "Tu ciudad, País",
  hours: "Lun – Sáb · 7:00 a. m. – 6:00 p. m.",
};

export const OWNER = {
  name: "Juan Bautista Jiménez Jiménez",
  shortName: "Juan Bautista",
  role: "Técnico en equipos médicos · Fundador",
  // Guarda una foto en public/images/juan-bautista.jpg para mostrarla
  photo: "images/juan-bautista.jpg",
};

export const NAV = [
  { href: "#nosotros", label: "Quién soy" },
  { href: "#servicios", label: "Servicios" },
  { href: "#fabricacion", label: "Fabricación" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#preguntas", label: "Preguntas" },
];

/** Datos técnicos generales (no son cifras de la empresa) */
export const CAPABILITIES = [
  { title: "Autoclaves verticales, horizontales y de mesa", text: "Equipos de distintas marcas y capacidades." },
  { title: "Ciclos de 121 °C y 134 °C", text: "Ajuste y verificación de parámetros de esterilización." },
  { title: "Servicio en sitio y en taller", text: "Diagnóstico y mantenimiento donde está tu equipo." },
  { title: "Informe técnico en cada servicio", text: "Registro de lo realizado y recomendaciones." },
];

export const SECTORS = [
  "Hospitales",
  "Clínicas",
  "Consultorios odontológicos",
  "Laboratorios",
  "Veterinarias",
  "Centros de estética",
];

export const SERVICES = [
  {
    id: "reparacion",
    number: "01",
    title: "Reparación",
    description:
      "Diagnóstico y corrección de fallas eléctricas, electrónicas y mecánicas para devolver el equipo a operación segura.",
    items: [
      "Resistencias y sistema de calentamiento",
      "Tarjetas electrónicas y controladores",
      "Fugas de vapor y cambio de empaques",
      "Válvulas, solenoides y sensores",
      "Bombas de vacío y de agua",
    ],
  },
  {
    id: "mantenimiento",
    number: "02",
    title: "Mantenimiento",
    description:
      "Programas preventivos y correctivos que prolongan la vida útil del equipo y reducen paradas no programadas.",
    items: [
      "Limpieza y descalcificación de cámara",
      "Revisión de manómetros y termostatos",
      "Prueba de válvula de seguridad",
      "Verificación de ciclos y hermeticidad",
      "Hoja de vida del equipo",
    ],
  },
  {
    id: "fabricacion",
    number: "03",
    title: "Fabricación",
    description:
      "Diseño y construcción de autoclaves desde cero, a la medida de la capacidad, el espacio y el uso de cada cliente.",
    items: [
      "Diseño según volumen y aplicación",
      "Cámara en acero inoxidable",
      "Sistema de control y seguridad",
      "Pruebas de presión antes de la entrega",
      "Instalación y capacitación",
    ],
  },
];

export const EXTRAS = [
  { title: "Instalación", text: "Puesta en marcha de equipos nuevos y usados." },
  { title: "Calibración", text: "Ajuste de temperatura, presión y tiempos de ciclo." },
  { title: "Repuestos", text: "Suministro de partes y accesorios." },
  { title: "Asesoría", text: "Orientación en compra o renovación de equipos." },
];

export const SPECS = [
  ["Cámara", "Acero inoxidable"],
  ["Control", "Digital o análogo, según requerimiento"],
  ["Seguridad", "Válvula de alivio, manómetro y termostato"],
  ["Pruebas", "Presión, temperatura y hermeticidad"],
  ["Entrega", "Instalación, capacitación y documentación"],
];

export const BUILD_STEPS = [
  { title: "Levantamiento", text: "Capacidad, tipo de carga, espacio disponible y alimentación eléctrica." },
  { title: "Diseño", text: "Dimensiones, materiales, sistema de control y elementos de seguridad." },
  { title: "Construcción", text: "Fabricación de la cámara, ensamble de componentes y cableado." },
  { title: "Pruebas", text: "Verificación de presión, temperatura, ciclos completos y válvulas." },
  { title: "Entrega", text: "Instalación, capacitación del personal y documentación." },
];

export const PROCESS = [
  { title: "Solicitud", text: "Nos cuentas qué equipo tienes y qué necesitas." },
  { title: "Diagnóstico", text: "Revisión técnica para identificar la causa real." },
  { title: "Cotización", text: "Propuesta clara, con alcance y tiempos definidos." },
  { title: "Ejecución y entrega", text: "Trabajo, pruebas de funcionamiento e informe." },
];

/**
 * TRABAJOS DEL PORTAFOLIO  ⚠️ Ejemplos: reemplazar por trabajos reales
 * - Guarda las fotos en public/images/trabajos/
 * - image: ruta de la foto (si no existe, se muestra un marcador neutro)
 * - category: "reparacion" | "mantenimiento" | "fabricacion"
 */
export const WORKS = [
  {
    title: "Autoclave horizontal a la medida",
    text: "Diseño y construcción completa con cámara en acero inoxidable y panel de control digital.",
    category: "fabricacion",
    image: "images/trabajos/trabajo-1.jpg",
  },
  {
    title: "Sistema de calentamiento",
    text: "Cambio de resistencias y ajuste del control de temperatura.",
    category: "reparacion",
    image: "images/trabajos/trabajo-2.jpg",
  },
  {
    title: "Mantenimiento preventivo integral",
    text: "Limpieza de cámara, revisión de válvulas y verificación de ciclos.",
    category: "mantenimiento",
    image: "images/trabajos/trabajo-3.jpg",
  },
  {
    title: "Empaque y cierre de puerta",
    text: "Corrección de fugas de vapor y ajuste del mecanismo de cierre.",
    category: "reparacion",
    image: "images/trabajos/trabajo-4.jpg",
  },
  {
    title: "Autoclave vertical",
    text: "Equipo compacto diseñado para el espacio y el volumen de trabajo del cliente.",
    category: "fabricacion",
    image: "images/trabajos/trabajo-5.jpg",
  },
  {
    title: "Calibración de presión",
    text: "Verificación de manómetro y prueba de la válvula de seguridad.",
    category: "mantenimiento",
    image: "images/trabajos/trabajo-6.jpg",
  },
];

export const CATEGORIES = {
  reparacion: "Reparación",
  mantenimiento: "Mantenimiento",
  fabricacion: "Fabricación",
};

export const FAQ = [
  {
    q: "¿Cada cuánto se debe hacer mantenimiento a un autoclave?",
    a: "Depende del uso y de las recomendaciones del fabricante. Un equipo de uso diario se beneficia de un mantenimiento preventivo periódico; en la visita técnica se define la frecuencia adecuada para cada caso.",
  },
  {
    q: "¿Atienden autoclaves de cualquier marca?",
    a: "Se trabaja con autoclaves de distintas marcas y tipos: verticales, horizontales y de mesa. Indícanos la marca y el modelo del equipo para confirmarte.",
  },
  {
    q: "¿Cuánto tiempo toma fabricar un autoclave?",
    a: "Depende del tamaño, el diseño y la disponibilidad de materiales. Después del levantamiento se entrega un cronograma con los tiempos estimados.",
  },
  {
    q: "¿El servicio se presta en sitio?",
    a: "Sí. El diagnóstico y el mantenimiento pueden realizarse en el consultorio, clínica o laboratorio. Las reparaciones mayores pueden requerir trasladar el equipo al taller.",
  },
  {
    q: "¿Se entrega soporte del trabajo realizado?",
    a: "Sí. Al finalizar cada servicio se entrega un informe técnico con lo realizado, los repuestos utilizados y las recomendaciones para el equipo.",
  },
];

export const waLink = (text = "Hola, quiero información sobre los servicios de autoclaves de Tecni Jiménez.") =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
