import Link from "next/link";
import { seoPages } from "@/config/seo-pages";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const audiences = [
  { label: "Odontología", href: seoPages.dentistas.path },
  { label: "Psicología", href: seoPages.psicologos.path },
  { label: "Medicina", href: seoPages.consultorios.path },
  { label: "Fisioterapia", href: seoPages.fisioterapeutas.path },
  { label: "Nutrición", href: seoPages.nutricionistas.path },
  { label: "Especialistas", href: seoPages.consultorios.path },
  { label: "Clínicas pequeñas", href: seoPages.consultorios.path },
  { label: "Otros consultorios", href: seoPages.consultorios.path },
];

export function Audiences() {
  return (
    <section id="para-quien" className="bg-canvas py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Para quién es"
          title="Hecho para profesionales de la salud"
          description="Adaptamos el contenido y la estructura del sitio a la forma en que cada especialidad presenta su trabajo."
        />

        <div className="mt-10 grid grid-cols-2 gap-x-8 border-t border-line sm:grid-cols-4">
          {audiences.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="border-b border-line py-4 text-sm font-medium text-ink-800 hover:text-accent-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
            >
              {label}
            </Link>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-sm text-ink-600">
          WebParaConsultorios es una empresa de tecnología. No brindamos asesoría médica
          ni formamos parte del equipo clínico de los consultorios con los que
          trabajamos.
        </p>
      </Container>
    </section>
  );
}
