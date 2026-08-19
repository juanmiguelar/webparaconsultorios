import type { Metadata } from "next";
import {
  AlertTriangle,
  Code,
  FileSearch,
  Gauge,
  MapPin,
  ScanSearch,
  Share2,
  Smartphone,
} from "lucide-react";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { seoFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
import { KeyTakeaways } from "@/components/ui/KeyTakeaways";
import { InlineFAQ } from "@/components/ui/InlineFAQ";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ShareButton } from "@/components/ui/ShareButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const page = seoPages.seo;

export const metadata: Metadata = buildMetadata(page);

const practices = [
  { icon: Code, label: "HTML semántico", body: "Encabezados, secciones y contenido estructurados de forma que los buscadores puedan interpretarlos correctamente." },
  { icon: FileSearch, label: "Metadata única por página", body: "Cada página tiene su propio título y descripción, alineados con lo que esa página realmente responde." },
  { icon: Share2, label: "Open Graph y Twitter Card", body: "Para que el sitio se vea bien al compartirse en redes sociales o WhatsApp." },
  { icon: ScanSearch, label: "Sitemap y robots.txt", body: "Le indican a Google qué páginas existen y cuáles puede indexar." },
  { icon: Gauge, label: "Páginas rápidas", body: "Menos JavaScript innecesario y componentes de servidor por defecto." },
  { icon: Smartphone, label: "Diseño responsive", body: "La experiencia en celular se prioriza desde el diseño, no se ajusta después." },
  { icon: MapPin, label: "SEO local para Costa Rica", body: "El contenido menciona naturalmente la ubicación y el área de servicio." },
  { icon: FileSearch, label: "Datos estructurados (JSON-LD)", body: "Organization y, cuando corresponde, BreadcrumbList y FAQPage, con información real." },
];

export default function SeoConsultoriosPage() {
  return (
    <>
      <ArticleSection className="pb-8 pt-8 sm:pb-10 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { name: "Inicio", path: "/" },
              { name: "SEO para consultorios", path: page.path },
            ]}
          />
          <ShareButton
            title={page.title}
            text={page.description}
            url={`${siteConfig.url}${page.path}`}
          />
        </div>

        <h1 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
          {page.h1}
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
          &ldquo;SEO&rdquo; suele venderse con promesas que nadie puede cumplir. Aquí explicamos, en términos
          concretos, qué buenas prácticas técnicas aplicamos a cada página que construimos y qué
          es realista esperar de Google.
        </p>

        <div className="mt-6">
          <WhatsAppButton
            label="Cotizar mi página por WhatsApp"
            source="hero"
            message={page.whatsappMessage}
            size="lg"
          />
        </div>

        <div className="mt-10 max-w-xl">
          <KeyTakeaways
            items={[
              "Aplicamos buenas prácticas técnicas de SEO a cada página que construimos.",
              "Esto mejora la capacidad de tu consultorio de ser encontrado, no garantiza una posición.",
              "El SEO local funciona mejor cuando el contenido menciona tu ubicación de forma natural.",
              "Ninguna empresa seria puede prometer el primer lugar en Google.",
            ]}
          />
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
          <p className="max-w-2xl text-sm leading-relaxed text-amber-900">
            Ninguna empresa puede garantizar una posición específica en Google, pero una página
            técnicamente bien construida establece una base sólida para mejorar la presencia
            digital del consultorio.
          </p>
        </div>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Buenas prácticas que aplicamos
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {practices.map(({ icon: Icon, label, body }) => (
            <div key={label} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-navy-950">{label}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm text-slate-600">
            ¿Quieres una página construida con estas prácticas?
          </p>
          <WhatsAppButton
            label="Escríbenos por WhatsApp"
            source="content"
            message={page.whatsappMessage}
            variant="outline"
          />
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Qué sí podemos ofrecer, y qué no
        </h2>
        <div
          role="region"
          aria-label="Qué podemos ofrecer y qué no en SEO"
          tabIndex={0}
          className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Sí podemos
                </th>
                <th scope="col" className="px-4 py-3">
                  No podemos ni prometemos
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ["Construir la página con buenas prácticas técnicas de SEO", "Garantizar una posición específica en Google"],
                ["Facilitar la indexación de tu página", "Prometer un número de visitas o pacientes"],
                ["Estructurar contenido con SEO local en mente", "Manipular resultados de búsqueda"],
                ["Preparar sitemap, robots.txt y datos estructurados", "Comprar reseñas o señales falsas"],
              ].map(([can, cannot]) => (
                <tr key={can}>
                  <td className="px-4 py-3 font-medium text-teal-700">{can}</td>
                  <td className="px-4 py-3 text-slate-600">{cannot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 max-w-3xl">
          <InlineFAQ items={seoFaqs} />
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
        <div className="rounded-3xl bg-navy-950 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Construyamos una base sólida para tu presencia en Google
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Sin promesas de rankings, con buenas prácticas técnicas desde el primer día.
          </p>
          <div className="mt-6 flex justify-center">
            <WhatsAppButton
              label="Cotizar mi página por WhatsApp"
              source="final_cta"
              message={page.whatsappMessage}
              size="lg"
            />
          </div>
        </div>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-xl font-bold text-navy-950">Páginas relacionadas</h2>
        <div className="mt-6">
          <RelatedLinks
            links={[
              {
                label: "Páginas web para consultorios",
                href: seoPages.consultorios.path,
                description: "Qué incluye este servicio y cómo trabajamos, en general.",
              },
              {
                label: "Páginas web para dentistas",
                href: seoPages.dentistas.path,
                description: "El mismo enfoque, adaptado a consultorios dentales.",
              },
            ]}
          />
        </div>
      </ArticleSection>
    </>
  );
}
