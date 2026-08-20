import { getWhatsAppUrl } from "@/lib/whatsapp";

const CANVAS = "#EFE6D8";
const CREAM = "#F7F1E4";
const INK = "#3A3530";
const SAGE = "#7C8A72";

const services = [
  {
    title: "Terapia individual",
    body: "Acompañamiento para procesos personales, emocionales y de adaptación.",
  },
  {
    title: "Consulta virtual",
    body: "Sesiones desde un espacio privado, sin desplazamientos.",
  },
  {
    title: "Consulta presencial",
    body: "Atención en consultorio con cita previa, en un ambiente tranquilo.",
  },
];

function CalmMark() {
  return (
    <svg viewBox="0 0 520 380" className="h-full w-full" role="presentation" aria-hidden="true">
      <rect width="520" height="380" fill={CREAM} />
      <circle cx="200" cy="190" r="150" fill={SAGE} opacity="0.55" />
      <rect x="300" y="60" width="180" height="260" fill={INK} opacity="0.85" />
      <path
        d="M40 320 C160 260, 340 260, 480 320"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        opacity="0.25"
      />
    </svg>
  );
}

const navLinks = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Servicios", href: "#servicios" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export function PsicologiaDemo() {
  return (
    <div
      className="@container"
      style={{ fontFamily: "var(--font-karla), sans-serif", backgroundColor: CANVAS, color: INK }}
    >
      <header className="flex items-center justify-between px-6 py-4">
        <span
          className="text-base font-semibold"
          style={{ fontFamily: "var(--font-lora), serif" }}
        >
          Espacio Psicológico Raíces
        </span>
        <nav aria-label="Navegación de la demo" className="hidden items-center gap-6 text-sm font-medium @2xl:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:opacity-70">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="rounded-sm px-4 py-2 text-sm font-semibold text-white"
          style={{ backgroundColor: INK }}
        >
          Solicitar cita
        </a>
      </header>

      <section className="px-6 pb-4 pt-10 @lg:pt-14">
        <h1
          className="max-w-2xl text-4xl leading-tight @lg:text-5xl"
          style={{ fontFamily: "var(--font-lora), serif" }}
        >
          Un espacio para hablar con calma y claridad.
        </h1>
      </section>

      <section className="grid gap-10 px-6 pb-14 @2xl:grid-cols-[1.5fr_1fr] @2xl:items-start">
        <div className="aspect-[4/3] w-full overflow-hidden">
          <CalmMark />
        </div>
        <div className="@2xl:pt-6">
          <p className="max-w-xs text-base leading-relaxed opacity-80">
            Acompañamiento psicológico para adultos, en modalidad presencial y
            virtual.
          </p>
          <a
            href="#contacto"
            className="mt-5 inline-block rounded-sm px-5 py-3 text-sm font-semibold text-white"
            style={{ backgroundColor: SAGE }}
          >
            Solicitar una cita
          </a>
          <dl className="mt-8 space-y-3 border-t pt-4 text-sm" style={{ borderColor: INK, opacity: 0.85 }}>
            <div className="flex justify-between gap-4">
              <dt className="opacity-60">Ubicación</dt>
              <dd>Heredia, Costa Rica</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="opacity-60">Horario</dt>
              <dd className="text-right">Martes a sábado, 9:00–6:00</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="servicios" className="border-t px-6 py-14" style={{ borderColor: "rgba(58,53,48,0.15)" }}>
        <h2 className="text-xl font-semibold uppercase tracking-wide opacity-60">
          Servicios
        </h2>
        <div className="mt-8 divide-y" style={{ borderColor: INK }}>
          {services.map((service) => (
            <div key={service.title} className="grid gap-2 border-t py-6 first:border-t-0 @lg:grid-cols-[1fr_2fr]" style={{ borderColor: "rgba(58,53,48,0.15)" }}>
              <h3
                className="text-xl"
                style={{ fontFamily: "var(--font-lora), serif" }}
              >
                {service.title}
              </h3>
              <p className="max-w-md text-sm leading-relaxed opacity-80">{service.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="sobre-mi"
        className="border-t px-6 py-14"
        style={{ borderColor: "rgba(58,53,48,0.15)", backgroundColor: CREAM }}
      >
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: SAGE }}>
            Sobre mí
          </p>
          <h2 className="mt-2 text-2xl" style={{ fontFamily: "var(--font-lora), serif" }}>
            Lic. Daniel Fonseca (contenido demostrativo)
          </h2>
          <p className="mt-1 text-sm font-medium opacity-70">Psicólogo clínico</p>
          <p className="mt-4 text-sm leading-relaxed opacity-80">
            Este perfil es contenido de ejemplo para esta demostración. Aquí iría una
            descripción real del profesional: su enfoque terapéutico y su forma de
            trabajo, en sus propias palabras.
          </p>
        </div>
      </section>

      <section id="preguntas" className="border-t px-6 py-14" style={{ borderColor: "rgba(58,53,48,0.15)" }}>
        <div className="mx-auto max-w-2xl">
          <h2 className="text-xl font-semibold uppercase tracking-wide opacity-60">
            Antes de comenzar
          </h2>
          <p className="mt-4 text-base leading-relaxed opacity-80">
            La primera sesión es un espacio para conversar sobre el motivo de consulta
            y entender qué tipo de acompañamiento puede ser más adecuado. No hay
            obligación de continuar después de esa primera conversación.
          </p>
        </div>
      </section>

      <section
        id="contacto"
        className="border-t px-6 py-14 text-white @2xl:py-20"
        style={{ borderColor: "rgba(58,53,48,0.15)", backgroundColor: INK }}
      >
        <div className="mx-auto max-w-lg text-center">
          <h2 className="text-2xl @lg:text-3xl" style={{ fontFamily: "var(--font-lora), serif" }}>
            ¿Quieres una página así para tu consultorio?
          </h2>
          <p className="mt-3 text-sm leading-relaxed opacity-80">
            Esta es una página de demostración: este botón no contacta a un consultorio
            real. Escríbenos por WhatsApp si quieres cotizar la tuya.
          </p>
          <a
            href={getWhatsAppUrl(
              "Hola, vi la demo de página para consultorio de psicología de WebParaConsultorios y me gustaría cotizar algo similar."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-sm px-6 py-3 text-sm font-semibold"
            style={{ backgroundColor: SAGE, color: "white" }}
          >
            Cotizar mi página por WhatsApp
          </a>
        </div>
      </section>

      <footer className="px-6 py-8 text-xs opacity-70">
        <p style={{ fontFamily: "var(--font-lora), serif" }} className="font-medium">
          Espacio Psicológico Raíces
        </p>
        <p className="mt-1">Página demostrativa creada por WebParaConsultorios.</p>
      </footer>
    </div>
  );
}
