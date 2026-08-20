import { getWhatsAppUrl } from "@/lib/whatsapp";

const CANVAS = "#F6F1E7";
const INK = "#1B2A38";
const ACCENT = "#3D6B66";
const STONE = "#C9C0AE";

const treatments = [
  {
    number: "01",
    title: "Odontología general",
    body: "Limpiezas, revisiones periódicas y tratamientos preventivos para toda la familia.",
  },
  {
    number: "02",
    title: "Estética dental",
    body: "Blanqueamiento y carillas para una sonrisa más uniforme y luminosa.",
  },
  {
    number: "03",
    title: "Ortodoncia",
    body: "Brackets tradicionales y alineadores estéticos, según cada caso.",
  },
  {
    number: "04",
    title: "Implantes",
    body: "Reposición de piezas dentales con planificación individual.",
  },
];

function SmileMark() {
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" role="presentation" aria-hidden="true">
      <rect width="480" height="360" fill={CANVAS} />
      <rect x="0" y="0" width="180" height="360" fill={STONE} opacity="0.35" />
      <path
        d="M120 180 C180 260, 300 260, 360 180"
        fill="none"
        stroke={ACCENT}
        strokeWidth="14"
        strokeLinecap="round"
      />
      {[150, 195, 240, 285, 330].map((cx, i) => (
        <circle key={cx} cx={cx} cy={200 + (i % 2 === 0 ? 6 : -4)} r="9" fill={INK} />
      ))}
      <circle cx="80" cy="80" r="3" fill={INK} opacity="0.4" />
      <circle cx="400" cy="280" r="4" fill={ACCENT} opacity="0.5" />
    </svg>
  );
}

function FacilityMark() {
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="presentation" aria-hidden="true">
      <rect width="480" height="320" fill={INK} />
      <rect x="40" y="60" width="160" height="200" fill={CANVAS} opacity="0.92" />
      <rect x="220" y="40" width="220" height="120" fill={ACCENT} opacity="0.85" />
      <rect x="220" y="180" width="220" height="80" fill={STONE} opacity="0.5" />
      <line x1="40" y1="160" x2="200" y2="160" stroke={INK} strokeWidth="2" opacity="0.15" />
    </svg>
  );
}

function ProfileMark() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" role="presentation" aria-hidden="true">
      <rect width="200" height="200" fill={ACCENT} />
      <circle cx="100" cy="82" r="38" fill={CANVAS} />
      <path d="M40 190 C40 130, 160 130, 160 190 Z" fill={CANVAS} />
    </svg>
  );
}

const navLinks = [
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
];

export function DentalDemo() {
  return (
    <div
      className="@container"
      style={{ fontFamily: "var(--font-work-sans), sans-serif", backgroundColor: CANVAS, color: INK }}
    >
      <header
        className="flex items-center justify-between border-b px-6 py-4"
        style={{ borderColor: STONE }}
      >
        <span className="text-base font-bold tracking-tight">Clínica Dental Sonrisa</span>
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
          style={{ backgroundColor: ACCENT }}
        >
          Agendar cita
        </a>
      </header>

      <section className="grid gap-10 px-6 py-14 @2xl:grid-cols-2 @2xl:items-center @2xl:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: ACCENT }}>
            Consultorio dental · San José, Costa Rica
          </p>
          <h1 className="mt-4 max-w-md text-3xl font-bold leading-tight @lg:text-4xl">
            Odontología moderna, atención cercana.
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed opacity-80">
            Cuidamos tu sonrisa con tratamientos personalizados y tecnología actual, en
            un espacio pensado para que te sientas en confianza.
          </p>
          <a
            href="#contacto"
            className="mt-6 inline-block rounded-sm px-5 py-3 text-sm font-semibold text-white"
            style={{ backgroundColor: INK }}
          >
            Agendar cita
          </a>
        </div>
        <div className="aspect-[4/3] w-full overflow-hidden">
          <SmileMark />
        </div>
      </section>

      <section id="tratamientos" className="border-t px-6 py-14" style={{ borderColor: STONE }}>
        <h2 className="text-2xl font-bold">Tratamientos</h2>
        <div className="mt-8 grid gap-8 @lg:grid-cols-2">
          {treatments.map((t) => (
            <div key={t.number}>
              <span className="text-sm font-bold" style={{ color: ACCENT }}>
                {t.number}
              </span>
              <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
              <p className="mt-1.5 max-w-xs text-sm leading-relaxed opacity-75">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="nosotros"
        className="grid gap-10 border-t px-6 py-14 @2xl:grid-cols-[1fr_1.4fr] @2xl:items-center"
        style={{ borderColor: STONE }}
      >
        <div className="aspect-square w-full max-w-xs overflow-hidden justify-self-center @2xl:justify-self-start">
          <ProfileMark />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: ACCENT }}>
            Conoce a tu odontóloga
          </p>
          <h2 className="mt-2 text-2xl font-bold">Dra. Andrea Solís (contenido demostrativo)</h2>
          <p className="mt-1 text-sm font-medium opacity-70">Odontología general y estética</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed opacity-80">
            Este perfil es contenido de ejemplo para esta demostración. Aquí iría una
            descripción real de la profesional: su enfoque de atención y las áreas en
            las que se especializa.
          </p>
        </div>
      </section>

      <section id="ubicacion" className="border-t px-6 py-14" style={{ borderColor: STONE }}>
        <h2 className="text-2xl font-bold">Nuestro consultorio</h2>
        <div className="mt-8 grid gap-8 @2xl:grid-cols-[1.3fr_1fr] @2xl:items-center">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <FacilityMark />
          </div>
          <div className="grid grid-cols-2 gap-6 @lg:grid-cols-1">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide opacity-60">
                Ubicación
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed">San José, Costa Rica</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide opacity-60">
                Horario
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed">
                Lunes a viernes, 8:00 a.m. a 5:00 p.m.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contacto"
        className="border-t px-6 py-14 text-white @2xl:py-20"
        style={{ borderColor: STONE, backgroundColor: INK }}
      >
        <div className="mx-auto max-w-lg text-center">
          <h2 className="text-2xl font-bold @lg:text-3xl">¿Quieres agendar una cita?</h2>
          <p className="mt-3 text-sm leading-relaxed opacity-80">
            Esta es una página de demostración: este botón no contacta a una clínica
            real. Si quieres una página como esta para tu consultorio, escríbenos por
            WhatsApp.
          </p>
          <a
            href={getWhatsAppUrl(
              "Hola, vi la demo de página para consultorio dental de WebParaConsultorios y me gustaría cotizar algo similar."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-sm px-6 py-3 text-sm font-semibold"
            style={{ backgroundColor: ACCENT, color: "white" }}
          >
            Cotizar mi página por WhatsApp
          </a>
        </div>
      </section>

      <footer className="border-t px-6 py-8 text-xs opacity-70" style={{ borderColor: STONE }}>
        <p className="font-semibold">Clínica Dental Sonrisa</p>
        <p className="mt-1">San José, Costa Rica · Contenido demostrativo</p>
      </footer>
    </div>
  );
}
