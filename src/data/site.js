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
  city: "Barranquilla, Atlántico · Colombia",
  coverage: "Servicio en toda Colombia",
  hours: "Lun – Sáb · 7:00 a. m. – 6:00 p. m.",
};

export const OWNER = {
  name: "Juan Bautista Jiménez Jiménez",
  shortName: "Juan Bautista",
  role: "Especialista en autoclaves · Fundador",
  photo: "images/juan-bautista.jpg",
};

/** Habilidades de Juan Bautista (perfil "Quién soy") */
export const SKILLS = [
  { title: "Diagnóstico de fallas", text: "Encuentra la causa real del problema antes de cambiar una sola pieza." },
  { title: "Electricidad y control", text: "Resistencias, tarjetas, termostatos, temporizadores y controladores digitales." },
  { title: "Mecánica y vapor", text: "Válvulas, solenoides, empaques, bombas y mecanismos de cierre de puerta." },
  { title: "Restauración en acero inoxidable", text: "Recupera cámaras, carcasas y paneles hasta dejarlos como nuevos." },
  { title: "Calibración", text: "Ajuste de presión, temperatura y tiempos de ciclo con pruebas reales." },
  { title: "Equipos de todas las marcas", text: "Autoclaves horizontales, verticales y de mesa, nacionales e importados." },
];

export const NAV = [
  { href: "#nosotros", label: "Quién soy" },
  { href: "#servicios", label: "Servicios" },
  { href: "#restauracion", label: "Restauración" },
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
    id: "restauracion",
    number: "03",
    title: "Restauración",
    description:
      "Recuperación integral de autoclaves usados o fuera de servicio: se reconstruye lo necesario y el equipo vuelve a operar como nuevo.",
    items: [
      "Desarme e inspección completa",
      "Recuperación de cámara y carcasa en acero inoxidable",
      "Nuevo panel de control y cableado",
      "Cambio de válvulas, manómetros y empaques",
      "Pruebas de presión antes de la entrega",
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
  ["Equipo", "Autoclaves usados, dañados o fuera de servicio"],
  ["Carcasa", "Recuperación o reemplazo en acero inoxidable"],
  ["Control", "Actualización a panel digital o análogo"],
  ["Seguridad", "Válvula de alivio, manómetro y termostato"],
  ["Pruebas", "Presión, temperatura y hermeticidad"],
  ["Entrega", "Instalación, capacitación y documentación"],
];

export const BUILD_STEPS = [
  { title: "Evaluación", text: "Estado de la cámara, la carcasa, el sistema eléctrico y los elementos de seguridad." },
  { title: "Desarme", text: "Limpieza a fondo e identificación de las piezas a recuperar o reemplazar." },
  { title: "Restauración", text: "Recuperación de la cámara y la carcasa, nuevo panel de control y cableado." },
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
 * TRABAJOS DEL PORTAFOLIO  (revisa que títulos y descripciones correspondan a cada trabajo)
 * - Guarda las fotos en public/images/trabajos/
 * - image: ruta de la foto (si no existe, se muestra un marcador neutro)
 * - category: "reparacion" | "mantenimiento" | "restauracion"
 */
export const WORKS = [
  {
    title: "Autoclave de 175 litros restaurado",
    text: "Recuperación de la carcasa en acero inoxidable, nuevo panel de control digital y manómetros.",
    category: "restauracion",
    image: "images/trabajos/trabajo-4.jpeg",
  },
  {
    title: "Cámara y puerta recuperadas",
    text: "El mismo equipo de 175 litros: cámara, bandejas y cierre de puerta listos para operar.",
    category: "restauracion",
    image: "images/trabajos/trabajo-3.jpeg",
  },
  {
    title: "Autoclave de mesa restaurado",
    text: "Carcasa renovada, control digital de temperatura, temporizador y manómetro.",
    category: "restauracion",
    image: "images/trabajos/trabajo-5.jpeg",
  },
  {
    title: "Autoclave horizontal Eastern",
    text: "Revisión de válvulas, manómetros, tubería de vapor y panel de control.",
    category: "mantenimiento",
    image: "images/trabajos/trabajo-2.jpeg",
  },
  {
    title: "Autoclave Matachana",
    text: "Diagnóstico y reparación de un equipo hospitalario de ciclos de 120 °C y 135 °C.",
    category: "reparacion",
    image: "images/trabajos/trabajo-6.jpeg",
  },
  {
    title: "Autoclave de cámara con panel renovado",
    text: "Carcasa en acero inoxidable, cierre de volante y nuevo panel con manómetros, controles e indicadores.",
    category: "restauracion",
    image: "images/trabajos/trabajo-7.jpeg",
  },
];

export const CATEGORIES = {
  reparacion: "Reparación",
  mantenimiento: "Mantenimiento",
  restauracion: "Restauración",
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
    q: "¿Cuánto tiempo toma restaurar un autoclave?",
    a: "Depende del tamaño, del estado del equipo y de la disponibilidad de repuestos. Después de la evaluación se entrega un cronograma con los tiempos estimados.",
  },
  {
    q: "¿El servicio se presta en sitio?",
    a: "Sí. El diagnóstico y el mantenimiento pueden realizarse en el consultorio, clínica o laboratorio. Las reparaciones mayores pueden requerir trasladar el equipo al taller.",
  },
  {
    q: "¿Atienden fuera de Barranquilla?",
    a: "Sí. La sede está en Barranquilla, Atlántico, y se presta servicio en toda Colombia. Escríbenos con la ubicación del equipo para coordinar la visita o el traslado.",
  },
  {
    q: "¿Se entrega soporte del trabajo realizado?",
    a: "Sí. Al finalizar cada servicio se entrega un informe técnico con lo realizado, los repuestos utilizados y las recomendaciones para el equipo.",
  },
];

export const waLink = (text = "Hola, quiero información sobre los servicios de autoclaves de Tecni Jiménez.") =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
