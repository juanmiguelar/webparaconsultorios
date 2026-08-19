import Link from "next/link";
import {
  Code,
  FileSearch,
  Gauge,
  MapPin,
  ScanSearch,
  Share2,
  Smartphone,
} from "lucide-react";
import { seoPages } from "@/config/seo-pages";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const practices = [
  { icon: Code, label: "HTML semántico" },
  { icon: FileSearch, label: "Titles y meta descriptions" },
  { icon: Share2, label: "Open Graph para redes sociales" },
  { icon: ScanSearch, label: "Sitemap y robots.txt" },
  { icon: Gauge, label: "Páginas rápidas" },
  { icon: Smartphone, label: "Diseño responsive" },
  { icon: MapPin, label: "SEO local para Costa Rica" },
  { icon: FileSearch, label: "Contenido correctamente estructurado" },
];

export function SeoSection() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Google y buscadores"
          title="Una página construida para tener presencia en Google"
          description="Aplicamos buenas prácticas técnicas de SEO desde el desarrollo, para que tu consultorio tenga una base sólida en buscadores."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {practices.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-slate-700">{label}</span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl rounded-2xl border border-teal-100 bg-teal-50 p-5 text-center text-sm leading-relaxed text-teal-900">
          Ninguna empresa puede garantizar una posición específica en Google, pero una
          página técnicamente bien construida establece una base sólida para mejorar la
          presencia digital del consultorio.
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            href={seoPages.seo.path}
            className="text-sm font-semibold text-teal-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm"
          >
            Ver el detalle de SEO para consultorios
          </Link>
        </div>
      </Container>
    </section>
  );
}
