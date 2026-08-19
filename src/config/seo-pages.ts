export type SearchIntent = "commercial" | "informational" | "navigational";

export type SeoPageConfig = {
  slug: string;
  path: string;
  cluster: "home" | "development" | "visibility";
  parent: string | null;
  searchIntent: SearchIntent;
  primaryTopic: string;
  title: string;
  description: string;
  h1: string;
  whatsappMessage: string;
  sitemapPriority: number;
};

export const seoPages = {
  home: {
    slug: "home",
    path: "/",
    cluster: "home",
    parent: null,
    searchIntent: "commercial",
    primaryTopic: "páginas web para consultorios Costa Rica",
    title: "WebParaConsultorios | Sitios web para consultorios y profesionales de la salud",
    description:
      "Creamos páginas web profesionales para consultorios, dentistas, psicólogos y profesionales de la salud en Costa Rica. Mejora tu presencia digital y facilita que nuevos pacientes te encuentren.",
    h1: "Páginas web profesionales para consultorios en Costa Rica",
    whatsappMessage:
      "Hola, vi WebParaConsultorios y me gustaría cotizar una página web para mi consultorio.",
    sitemapPriority: 1,
  },
  consultorios: {
    slug: "paginas-web-consultorios",
    path: "/paginas-web-consultorios",
    cluster: "development",
    parent: "/",
    searchIntent: "commercial",
    primaryTopic: "páginas web para consultorios",
    title: "Páginas web para consultorios en Costa Rica | WebParaConsultorios",
    description:
      "Cómo es una página web para un consultorio bien construida: qué debe incluir, cómo se organiza el trabajo y qué esperar del proceso, de inicio a publicación.",
    h1: "Una página web pensada para consultorios, no una plantilla genérica",
    whatsappMessage:
      "Hola, vi la información sobre páginas web para consultorios y me gustaría cotizar una página para mi consultorio.",
    sitemapPriority: 0.9,
  },
  dentistas: {
    slug: "paginas-web-dentistas",
    path: "/paginas-web-dentistas",
    cluster: "development",
    parent: "/paginas-web-consultorios",
    searchIntent: "commercial",
    primaryTopic: "páginas web para dentistas",
    title: "Páginas web para dentistas en Costa Rica | WebParaConsultorios",
    description:
      "Páginas web para consultorios y clínicas dentales: tratamientos, especialidades, ubicación y contacto organizados para que un paciente decida escribirte.",
    h1: "Convierte tu consultorio dental en una presencia profesional en internet",
    whatsappMessage:
      "Hola, vi la información sobre páginas web para dentistas y me gustaría cotizar una página para mi consultorio.",
    sitemapPriority: 0.8,
  },
  psicologos: {
    slug: "paginas-web-psicologos",
    path: "/paginas-web-psicologos",
    cluster: "development",
    parent: "/paginas-web-consultorios",
    searchIntent: "commercial",
    primaryTopic: "páginas web para psicólogos",
    title: "Páginas web para psicólogos en Costa Rica | WebParaConsultorios",
    description:
      "Páginas web para consultorios de psicología: cómo presentar tu enfoque, modalidades de consulta y contacto de forma clara, sin afirmaciones clínicas.",
    h1: "Una página que transmita confianza antes de la primera consulta",
    whatsappMessage:
      "Hola, vi la información sobre páginas web para psicólogos y me gustaría cotizar una página para mi consultorio.",
    sitemapPriority: 0.8,
  },
  fisioterapeutas: {
    slug: "paginas-web-fisioterapeutas",
    path: "/paginas-web-fisioterapeutas",
    cluster: "development",
    parent: "/paginas-web-consultorios",
    searchIntent: "commercial",
    primaryTopic: "páginas web para fisioterapeutas",
    title: "Páginas web para fisioterapeutas en Costa Rica | WebParaConsultorios",
    description:
      "Páginas web para consultorios de fisioterapia y rehabilitación: servicios, equipo, ubicación y WhatsApp organizados para pacientes que buscan tratamiento.",
    h1: "Presenta tus servicios de fisioterapia con claridad en internet",
    whatsappMessage:
      "Hola, vi la información sobre páginas web para fisioterapeutas y me gustaría cotizar una página para mi consultorio.",
    sitemapPriority: 0.8,
  },
  nutricionistas: {
    slug: "paginas-web-nutricionistas",
    path: "/paginas-web-nutricionistas",
    cluster: "development",
    parent: "/paginas-web-consultorios",
    searchIntent: "commercial",
    primaryTopic: "páginas web para nutricionistas",
    title: "Páginas web para nutricionistas en Costa Rica | WebParaConsultorios",
    description:
      "Páginas web para consultorios de nutrición: servicios, modalidades de atención, ubicación y contacto por WhatsApp en un sitio propio y profesional.",
    h1: "Una presencia digital propia para tu consultorio de nutrición",
    whatsappMessage:
      "Hola, vi la información sobre páginas web para nutricionistas y me gustaría cotizar una página para mi consultorio.",
    sitemapPriority: 0.8,
  },
  seo: {
    slug: "seo-consultorios",
    path: "/seo-consultorios",
    cluster: "visibility",
    parent: "/",
    searchIntent: "informational",
    primaryTopic: "SEO para consultorios",
    title: "SEO para consultorios: mejora tu presencia en Google | WebParaConsultorios",
    description:
      "Qué buenas prácticas técnicas de SEO aplicamos a las páginas de consultorios y qué es realista esperar de Google. Sin promesas de posiciones específicas.",
    h1: "Qué hacemos para que tu consultorio tenga mejor presencia en Google",
    whatsappMessage:
      "Hola, vi la información sobre SEO para consultorios y me gustaría cotizar una página para mi consultorio.",
    sitemapPriority: 0.6,
  },
} as const satisfies Record<string, SeoPageConfig>;

export type SeoPageKey = keyof typeof seoPages;

export const specialtyPages = [
  seoPages.dentistas,
  seoPages.psicologos,
  seoPages.fisioterapeutas,
  seoPages.nutricionistas,
] satisfies SeoPageConfig[];

export const indexablePages = Object.values(seoPages) satisfies SeoPageConfig[];
