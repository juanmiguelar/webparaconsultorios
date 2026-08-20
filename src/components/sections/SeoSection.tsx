import Link from "next/link";
import { seoPages } from "@/config/seo-pages";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const practices = [
  "HTML semántico",
  "Titles y meta descriptions",
  "Open Graph para redes sociales",
  "Sitemap y robots.txt",
  "Páginas rápidas",
  "Diseño responsive",
  "SEO local para Costa Rica",
  "Contenido correctamente estructurado",
];

export function SeoSection() {
  return (
    <section className="bg-canvas py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Google y buscadores"
          title="Una página construida para tener presencia en Google"
          description="Aplicamos buenas prácticas técnicas de SEO desde el desarrollo, para que tu consultorio tenga una base sólida en buscadores."
        />

        <ul className="mt-10 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {practices.map((label) => (
            <li key={label} className="border-t border-line py-3 text-sm text-ink-800">
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-2xl border border-line bg-surface p-5">
          <p className="text-sm leading-relaxed text-ink-800">
            Ninguna empresa puede garantizar una posición específica en Google, pero una
            página técnicamente bien construida establece una base sólida para mejorar la
            presencia digital del consultorio.
          </p>
          <Link
            href={seoPages.seo.path}
            className="mt-3 inline-block text-sm font-semibold text-accent-700 underline underline-offset-2 hover:text-accent-800"
          >
            Ver el detalle de SEO para consultorios →
          </Link>
        </div>
      </Container>
    </section>
  );
}
