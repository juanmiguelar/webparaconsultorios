export type NavLink = {
  label: string;
  href: string;
};

export type Founder = {
  name: string;
  role: string;
  bio: string;
  linkedin: string;
  website?: string;
};

export const siteConfig = {
  name: "WebParaConsultorios",
  tagline: "Páginas web profesionales para consultorios en Costa Rica",
  description:
    "Creamos páginas web profesionales para consultorios, dentistas, psicólogos y profesionales de la salud en Costa Rica. Mejora tu presencia digital y facilita que nuevos pacientes te encuentren.",
  country: "Costa Rica",
  locale: "es-CR",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://webparaconsultorios.com",

  whatsapp: {
    number: "50684590688",
    message:
      "Hola, vi WebParaConsultorios y me gustaría cotizar una página web para mi consultorio.",
  },

  nav: [
    { label: "Inicio", href: "/#inicio" },
    { label: "Servicios", href: "/paginas-web-consultorios" },
    { label: "Beneficios", href: "/#beneficios" },
    { label: "Cómo funciona", href: "/#como-funciona" },
    { label: "Nosotros", href: "/#nosotros" },
    { label: "FAQ", href: "/#faq" },
  ] satisfies NavLink[],

  founders: [
    {
      name: "Kenneth Sanabria Vargas",
      role: "Co-fundador",
      bio: "Fullstack developer con experiencia en JavaScript, TypeScript y Golang, trabajando en equipos y proyectos internacionales.",
      linkedin: "https://www.linkedin.com/in/kennethsvfox/",
      website: "https://kenfoxfire.github.io/Portafolio/",
    },
    {
      name: "Juan Miguel Arias Mejías",
      role: "Co-fundador",
      bio: "Software developer con más de 9 años de experiencia en desarrollo backend y plataformas en la nube, especializado en Golang, trabajando en equipos y proyectos internacionales.",
      linkedin: "https://www.linkedin.com/in/juan-miguel-arias/",
      website: "https://www.juanmiguel.dev/",
    },
  ] satisfies Founder[],
};

export type SiteConfig = typeof siteConfig;
