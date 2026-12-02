/**
 * Contenido y datos de contacto del sitio.
 * Fuente: sitio publicado en aviat2.riojadev.com.ar (relevado el 02/12/2026).
 * Ante un cambio de horario, teléfono o área, se edita solo este archivo.
 */

export interface GaleriaItem {
  src: string;
  alt: string;
  titulo: string;
  texto: string;
}

export interface MiembroEquipo {
  nombre: string;
  especialidad: string;
  foto?: string;
}

export interface ServicioItem {
  /** Etiqueta corta (uso interno / futuros filtros). */
  etiqueta: string;
  titulo: string;
  descripcion: string;
}

export interface AreaServicio {
  titulo: string;
  descripcion: string;
  items: string[];
}

/** Áreas de la clínica: cada una tiene su página propia. */
export interface Area {
  slug: string;
  href: string;
  /** Para quién es el área (se muestra junto al título). */
  publico: string;
  titulo: string;
  descripcion: string;
  horario: string;
  /** Foto real del área, si existe. Las áreas sin foto usan un panel tipográfico. */
  foto?: { src: string; alt: string };
}

/** Imágenes reales de la clínica alojadas en Cloudinary. */
export const IMG = {
  fachada:
    "https://res.cloudinary.com/dupkltqnw/image/upload/v1790829446/WhatsApp_Image_2026-09-30_at_11.41.01_PM_5_ck5wvp.jpg",
  pasillo:
    "https://res.cloudinary.com/dupkltqnw/image/upload/v1790829446/WhatsApp_Image_2026-09-30_at_11.41.01_PM_y3wsxs.jpg",
  ascensor:
    "https://res.cloudinary.com/dupkltqnw/image/upload/v1790829445/WhatsApp_Image_2026-09-30_at_11.40.50_PM_nrsu0i.jpg",
  dormitorio:
    "https://res.cloudinary.com/dupkltqnw/image/upload/v1790829447/WhatsApp_Image_2026-09-30_at_11.41.01_PM_4_ubx5wx.jpg",
  piezaAfuera:
    "https://res.cloudinary.com/dupkltqnw/image/upload/v1790829446/WhatsApp_Image_2026-09-30_at_11.41.01_PM_2_ooznkq.jpg",
  dosCamas:
    "https://res.cloudinary.com/dupkltqnw/image/upload/v1790829445/WhatsApp_Image_2026-09-30_at_11.41.01_PM_1_rs0d3g.jpg",
  telePieza:
    "https://res.cloudinary.com/dupkltqnw/image/upload/v1790829445/WhatsApp_Image_2026-09-30_at_11.40.55_PM_m7nd4n.jpg",
  piezaLarga:
    "https://res.cloudinary.com/dupkltqnw/image/upload/v1790829445/WhatsApp_Image_2026-09-30_at_11.41.00_PM_ygcqgf.jpg",
} as const;

/**
 * Optimiza una URL de Cloudinary: formato y calidad automáticos y ancho máximo.
 * Reduce el peso de las fotos sin tocar los archivos originales.
 */
export function cld(url: string, width: number): string {
  return url.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width},c_limit/`);
}

export const CONFIG = {
  nombre: "Aviat",
  subtitulo: "Centro Quirúrgico y de Medicina Ambulatoria",
  lema: "Cuidamos lo que más importa: Vos.",
  direccion: "Benjamín de la Vega 21",
  ciudad: "La Rioja, Argentina",
  whatsapp: "5493804692823",
  telefonoVisible: "+54 9 3804 69-2823",
  horarioGeneral: "Lunes a sábado, 08:00 a 22:00 h",
  desde: 2009,
} as const;

export const telHref = `tel:+${CONFIG.whatsapp}`;

export const mapsQuery = encodeURIComponent(`${CONFIG.direccion}, ${CONFIG.ciudad}`);
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

/** Enlace a WhatsApp, con mensaje precargado opcional. */
export function whatsappUrl(mensaje?: string): string {
  const base = `https://wa.me/${CONFIG.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

export const AREAS: Area[] = [
  {
    slug: "aviat",
    href: "/la-clinica/",
    publico: "Institucional",
    titulo: "Aviat",
    descripcion: "Sobre nosotros, servicios y ubicación.",
    horario: "Lunes a sábado, 08:00 a 22:00 h",
    foto: { src: IMG.fachada, alt: "Frente del Centro Quirúrgico y de Medicina Ambulatoria Aviat" },
  },
  {
    slug: "internacion",
    href: "/internacion/",
    publico: "Pacientes internados",
    titulo: "Internación",
    descripcion: "Habitaciones e información para pacientes y familiares.",
    horario: "Lunes a sábado, 08:00 a 22:00 h",
    foto: { src: IMG.piezaAfuera, alt: "Habitación de internación de Aviat vista desde el acceso" },
  },
  {
    slug: "clinica",
    href: "/clinica/",
    publico: "Recepción",
    titulo: "Clínica",
    descripcion: "Admisión, documentación para el ingreso y atención al público.",
    horario: "Lunes a sábado, 08:00 a 22:00 h",
    foto: { src: IMG.ascensor, alt: "Acceso por ascensor a los niveles de la clínica" },
  },
  {
    slug: "consultorios-externos",
    href: "/consultorios-externos/",
    publico: "Turnos",
    titulo: "Consultorios externos",
    descripcion: "Especialidades, profesionales y cómo sacar turno.",
    horario: "Lunes a viernes, 08:00 a 22:00 h",
    foto: { src: IMG.pasillo, alt: "Pasillo de consultorios de Aviat" },
  },
  {
    slug: "laboratorio",
    href: "/laboratorio/",
    publico: "Análisis clínicos",
    titulo: "Laboratorio",
    descripcion: "Laboratorio de análisis clínicos de la clínica.",
    horario: "Extracciones: lunes a viernes, 07:00 a 09:00 h",
  },
  {
    slug: "diagnostico-por-imagen",
    href: "/diagnostico-por-imagen/",
    publico: "Estudios",
    titulo: "Diagnóstico por imagen",
    descripcion: "Rayos X y ecografías.",
    horario: "Lunes a viernes, 09:00 a 12:00 h",
  },
];

export function getArea(slug: string): Area {
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) throw new Error(`Área inexistente: ${slug}`);
  return area;
}

export const GALERIA: GaleriaItem[] = [
  {
    src: IMG.piezaAfuera,
    alt: "Habitación de internación de Aviat vista desde el acceso",
    titulo: "Habitaciones de internación",
    texto: "Espacios individuales, luminosos y preparados para una recuperación tranquila.",
  },
  {
    src: IMG.dosCamas,
    alt: "Habitación doble con dos camas",
    titulo: "Habitaciones compartidas",
    texto: "Confort y privacidad también en las habitaciones de más de una cama.",
  },
  {
    src: IMG.telePieza,
    alt: "Habitación equipada con televisor",
    titulo: "Comodidades para el paciente",
    texto: "Cada habitación cuenta con el equipamiento necesario para una estadía cómoda.",
  },
  {
    src: IMG.piezaLarga,
    alt: "Vista amplia de una habitación de Aviat",
    titulo: "Ambientes amplios",
    texto: "Diseñamos cada ambiente pensando en el descanso y la calma.",
  },
  {
    src: IMG.pasillo,
    alt: "Pasillo de circulación de la clínica",
    titulo: "Circulaciones",
    texto: "Pasillos amplios y señalizados, fáciles de recorrer.",
  },
  {
    src: IMG.ascensor,
    alt: "Ascensor de la clínica",
    titulo: "Accesibilidad",
    texto: "Acceso por ascensor a todos los niveles del centro.",
  },
];

/** Equipo médico: si queda vacío, la sección no se muestra. */
export const EQUIPO: MiembroEquipo[] = [];

export const SERVICIOS: ServicioItem[] = [
  {
    etiqueta: "Quirófano",
    titulo: "Centro quirúrgico",
    descripcion:
      "Quirófanos equipados para cirugía general, traumatológica, cardiovascular, plástica, oftalmológica y más.",
  },
  {
    etiqueta: "Ambulatorio",
    titulo: "Medicina ambulatoria",
    descripcion: "Consultas, controles y procedimientos con ingreso y alta en el mismo día.",
  },
  {
    etiqueta: "Internación",
    titulo: "Internación",
    descripcion:
      "Habitaciones preparadas para una recuperación tranquila, con cobertura de las principales obras sociales.",
  },
  {
    etiqueta: "Traumatología",
    titulo: "Traumatología y Ortopedia",
    descripcion:
      "Artroscopías, prótesis de cadera y rodilla, lesiones de miembro superior y mano, punciones y PRP.",
  },
  {
    etiqueta: "Quemados",
    titulo: "Atención de pacientes quemados",
    descripcion:
      "Evaluación inicial, tratamiento y seguimiento personalizado por un equipo especializado.",
  },
  {
    etiqueta: "Diagnóstico",
    titulo: "Diagnóstico por imágenes",
    descripcion:
      "Ecografía, ecodoppler, laboratorio y anatomía patológica para un diagnóstico completo.",
  },
];

export const AREAS_ATENCION: AreaServicio[] = [
  {
    titulo: "Cirugía",
    descripcion: "Centro quirúrgico de medicina ambulatoria con múltiples especialidades.",
    items: [
      "Cirugía General",
      "Cirugía Cardiovascular",
      "Cirugía de Cabeza y Cuello",
      "Cirugía Maxilofacial",
      "Cirugía Plástica",
      "Cirugía Traumatológica",
      "Cirugía Oftalmológica",
      "Urología",
    ],
  },
  {
    titulo: "Traumatología y Ortopedia",
    descripcion: "Atención integral de patologías del aparato locomotor.",
    items: [
      "Artroscopías",
      "Prótesis de cadera y rodilla",
      "Patologías de rodilla y cadera",
      "Lesiones de miembro superior y mano",
      "Punciones articulares",
      "Plasma Rico en Plaquetas (PRP)",
    ],
  },
  {
    titulo: "Diagnóstico y estudios",
    descripcion: "Estudios complementarios para acompañar cada tratamiento.",
    items: [
      "Diagnóstico por imágenes",
      "Ecografía y ecodoppler",
      "Laboratorio",
      "Anatomía patológica",
    ],
  },
];

export const ESPECIALIDADES: string[] = [
  "Traumatología y Ortopedia",
  "Cirugía General",
  "Cirugía Cardiovascular",
  "Cirugía de Cabeza, Cara y Cuello",
  "Cirugía Maxilofacial",
  "Cirugía Plástica",
  "Oftalmología",
  "Otorrinolaringología",
  "Urología",
  "Cardiología",
  "Clínica Médica",
  "Dermatología",
  "Diabetología",
  "Nutrición",
  "Hematología",
  "Neurología",
  "Psicología",
  "Fisiatría",
  "Medicina Laboral",
];

export const ESTUDIOS_IMAGEN = ["Rayos X", "Ecografías"];

export interface NavLink {
  href: string;
  label: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

/** Navegación principal (igual a la del sitio publicado). */
export const NAV: NavItem[] = [
  {
    href: "/la-clinica/",
    label: "Aviat",
    children: [
      { href: "/la-clinica/", label: "Sobre nosotros" },
      { href: "/servicios/", label: "Servicios" },
      { href: "/ubicacion/", label: "Ubicación" },
    ],
  },
  { href: "/internacion/", label: "Internación" },
  { href: "/clinica/", label: "Clínica" },
  { href: "/consultorios-externos/", label: "Consultorios externos" },
  { href: "/laboratorio/", label: "Laboratorio" },
];

export const INSTITUCIONAL: NavLink[] = [
  { href: "/la-clinica/", label: "Sobre nosotros" },
  { href: "/servicios/", label: "Servicios" },
  { href: "/ubicacion/", label: "Ubicación" },
];
