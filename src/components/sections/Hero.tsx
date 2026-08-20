import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const trustIndicators = [
  "Desarrollo profesional",
  "Optimizado para móviles",
  "SEO técnico",
  "Hosting moderno",
];

export function Hero() {
  return (
    <section id="inicio" className="bg-canvas pt-14 pb-16 sm:pt-20 sm:pb-28 lg:pt-28">
      <Container className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-700">
            Desarrollo web para consultorios en Costa Rica
          </p>

          <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
            Páginas web profesionales para consultorios en Costa Rica
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-700">
            Ayudamos a profesionales de la salud a tener una presencia profesional en
            internet, mostrar sus servicios y facilitar que nuevos pacientes los
            encuentren y contacten.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <WhatsAppButton
              label="Cotizar mi página por WhatsApp"
              source="hero"
              size="lg"
            />
            <Link
              href="/#como-funciona"
              className="text-sm font-semibold text-ink-900 underline underline-offset-4 hover:text-accent-700"
            >
              Ver cómo funciona →
            </Link>
          </div>
        </div>

        <div className="border border-line bg-surface p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-ink-950">
            Cada página incluye
          </p>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {trustIndicators.map((label) => (
              <li key={label} className="py-3 text-sm text-ink-800">
                {label}
              </li>
            ))}
          </ul>
          <Link
            href="/#beneficios"
            className="mt-5 inline-block text-sm font-semibold text-accent-700 underline underline-offset-2 hover:text-accent-800"
          >
            Ver todos los beneficios →
          </Link>
        </div>
      </Container>
    </section>
  );
}
