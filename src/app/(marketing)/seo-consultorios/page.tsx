import type { Metadata } from "next";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { seoFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
import { Container } from "@/components/ui/Container";
import { KeyTakeaways } from "@/components/ui/KeyTakeaways";
import { InlineFAQ } from "@/components/ui/InlineFAQ";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ShareButton } from "@/components/ui/ShareButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const page = seoPages.seo;

export const metadata: Metadata = buildMetadata(page);

const practices = [
  { label: "HTML semántico", body: "Encabezados, secciones y contenido estructurados de forma que los buscadores puedan interpretarlos correctamente." },
  { label: "Metadata única por página", body: "Cada página tiene su propio título y descripción, alineados con lo que esa página realmente responde." },
  { label: "Open Graph y Twitter Card", body: "Para que el sitio se vea bien al compartirse en redes sociales o WhatsApp." },
  { label: "Sitemap y robots.txt", body: "Le indican a Google qué páginas existen y cuáles puede indexar." },
  { label: "Páginas rápidas", body: "Menos JavaScript innecesario y componentes de servidor por defecto." },
  { label: "Diseño responsive", body: "La experiencia en celular se prioriza desde el diseño, no se ajusta después." },
  { label: "SEO local para Costa Rica", body: "El contenido menciona naturalmente la ubicación y el área de servicio." },
  { label: "Datos estructurados (JSON-LD)", body: "Organization y, cuando corresponde, BreadcrumbList y FAQPage, con información real." },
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

        <h1 className="mt-6 max-w-3xl font-display text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          {page.h1}
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700">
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

      <ArticleSection tone="surface">
        <div className="max-w-2xl border border-line bg-canvas p-5">
          <p className="text-sm leading-relaxed text-ink-800">
            Ninguna empresa puede garantizar una posición específica en Google, pero una página
            técnicamente bien construida establece una base sólida para mejorar la presencia
            digital del consultorio.
          </p>
        </div>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Buenas prácticas que aplicamos
        </h2>
        <div className="mt-6 grid gap-x-8 divide-y divide-line border-t border-line sm:grid-cols-2 sm:divide-y-0">
          {practices.map(({ label, body }) => (
            <div key={label} className="border-b border-line py-4 sm:border-b-0 sm:py-4">
              <p className="text-sm font-semibold text-ink-950">{label}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-line bg-surface p-5">
          <p className="text-sm text-ink-700">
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

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Qué sí podemos ofrecer, y qué no
        </h2>
        <div
          role="region"
          aria-label="Qué podemos ofrecer y qué no en SEO"
          tabIndex={0}
          className="mt-6 overflow-x-auto border border-line bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
        >
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-line text-xs font-semibold uppercase tracking-wide text-ink-600">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Sí podemos
                </th>
                <th scope="col" className="px-4 py-3">
                  No podemos ni prometemos
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ["Construir la página con buenas prácticas técnicas de SEO", "Garantizar una posición específica en Google"],
                ["Facilitar la indexación de tu página", "Prometer un número de visitas o pacientes"],
                ["Estructurar contenido con SEO local en mente", "Manipular resultados de búsqueda"],
                ["Preparar sitemap, robots.txt y datos estructurados", "Comprar reseñas o señales falsas"],
              ].map(([can, cannot]) => (
                <tr key={can}>
                  <td className="px-4 py-3 font-medium text-accent-700">{can}</td>
                  <td className="px-4 py-3 text-ink-700">{cannot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 max-w-2xl">
          <InlineFAQ items={seoFaqs} />
        </div>
      </ArticleSection>

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-2xl font-semibold text-canvas sm:text-3xl">
            Construyamos una base sólida para tu presencia en Google
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-line">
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
        </Container>
      </section>

      <ArticleSection>
        <h2 className="font-display text-xl font-semibold text-ink-950">Páginas relacionadas</h2>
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
