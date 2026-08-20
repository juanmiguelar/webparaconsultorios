import type { Metadata } from "next";
import Link from "next/link";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { fisioterapeutasFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
import { Container } from "@/components/ui/Container";
import { KeyTakeaways } from "@/components/ui/KeyTakeaways";
import { InlineFAQ } from "@/components/ui/InlineFAQ";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ShareButton } from "@/components/ui/ShareButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const page = seoPages.fisioterapeutas;

export const metadata: Metadata = buildMetadata(page);

export default function FisioterapeutasPage() {
  return (
    <>
      <ArticleSection className="pb-8 pt-8 sm:pb-10 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { name: "Inicio", path: "/" },
              { name: "Páginas web para consultorios", path: seoPages.consultorios.path },
              { name: "Fisioterapeutas", path: page.path },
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
          Alguien con una lesión o molestia suele buscar fisioterapia con cierta urgencia. Una
          página clara sobre tus servicios, ubicación y disponibilidad puede ser la diferencia
          entre que te escriba a ti o al siguiente resultado de la búsqueda.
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
              "Organiza tus servicios de fisioterapia por tipo de tratamiento.",
              "Indica si atiendes en consultorio, a domicilio, o ambas modalidades.",
              "Muestra ubicación y horarios con claridad.",
              "WhatsApp como canal directo para agendar una cita.",
            ]}
          />
        </div>
      </ArticleSection>

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Qué necesita la web de un consultorio de fisioterapia
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          Muchos pacientes llegan a fisioterapia por indicación médica o después de una lesión.
          Quieren saber rápido si tratas el tipo de problema que tienen, dónde queda tu consultorio
          y si pueden escribirte directamente para coordinar.
        </p>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Qué puede incluir la página
        </h2>
        <div
          role="region"
          aria-label="Servicios de fisioterapia y qué mostrar en la página"
          tabIndex={0}
          className="mt-6 overflow-x-auto border border-line bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
        >
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-line text-xs font-semibold uppercase tracking-wide text-ink-600">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Servicio
                </th>
                <th scope="col" className="px-4 py-3">
                  Qué mostrar en la página
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ["Rehabilitación deportiva", "Tipos de lesión que tratas y equipo disponible."],
                ["Terapia manual", "Enfoque de trabajo y duración aproximada de sesión."],
                ["Fisioterapia general", "Condiciones comunes que atiendes."],
                ["Atención a domicilio", "Zonas de cobertura y cómo se coordina la visita."],
              ].map(([service, detail]) => (
                <tr key={service}>
                  <th scope="row" className="px-4 py-3 font-medium text-ink-900">
                    {service}
                  </th>
                  <td className="px-4 py-3 text-ink-700">{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ArticleSection>

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Beneficios
        </h2>
        <div className="mt-6 grid gap-8 divide-y divide-line border-t border-b border-line sm:grid-cols-2 sm:divide-y-0">
          <div className="py-5 sm:py-0">
            <h3 className="font-display text-base font-semibold text-ink-950">
              Ubicación y cobertura claras
            </h3>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-ink-700">
              Si atiendes en consultorio, un mapa ayuda a que te encuentren. Si te desplazas, puedes
              indicar tu zona de cobertura.
            </p>
          </div>
          <div className="py-5 sm:py-0">
            <h3 className="font-display text-base font-semibold text-ink-950">
              Modalidad a domicilio explicada
            </h3>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-ink-700">
              Si ofreces atención a domicilio, la página puede explicar cómo se coordina, sin
              necesidad de que el paciente pregunte por WhatsApp desde cero.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-line bg-canvas p-5">
          <p className="text-sm text-ink-700">
            ¿Quieres una página así para tu consultorio de fisioterapia?
          </p>
          <WhatsAppButton
            label="Escríbenos por WhatsApp"
            source="content"
            message={page.whatsappMessage}
            variant="outline"
          />
        </div>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Qué puede incluir la página
        </h2>
        <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {[
            "Servicios y tipos de terapia que ofreces",
            "Información sobre equipo o instalaciones",
            "Modalidad: consultorio, domicilio o ambas",
            "Ubicación y horarios de atención",
            "Botón de WhatsApp para agendar cita",
            "Preguntas frecuentes sobre el proceso",
          ].map((item) => (
            <li key={item} className="border-t border-line py-2.5 text-sm text-ink-800">
              {item}
            </li>
          ))}
        </ul>
      </ArticleSection>

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Presencia en Google
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          Construimos la página con buenas prácticas técnicas de SEO local, útiles para búsquedas
          como &ldquo;fisioterapia cerca de mí&rdquo;. No prometemos posiciones específicas; más detalle en{" "}
          <Link href={seoPages.seo.path} className="font-medium text-accent-700 underline hover:text-accent-800">
            SEO para consultorios
          </Link>
          .
        </p>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 max-w-2xl">
          <InlineFAQ items={fisioterapeutasFaqs} />
        </div>
      </ArticleSection>

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-2xl font-semibold text-canvas sm:text-3xl">
            Facilita que tus pacientes te encuentren
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-line">
            Cuéntanos qué servicios ofreces y armamos una página adecuada para tu consultorio.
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

      <ArticleSection tone="surface">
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
                label: "Páginas web para nutricionistas",
                href: seoPages.nutricionistas.path,
                description: "El mismo enfoque, adaptado a consultorios de nutrición.",
              },
              {
                label: "SEO para consultorios",
                href: seoPages.seo.path,
                description: "Qué hacemos, y qué no podemos garantizar, en buscadores.",
              },
            ]}
          />
        </div>
      </ArticleSection>
    </>
  );
}
