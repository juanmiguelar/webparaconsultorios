import type { Metadata } from "next";
import Link from "next/link";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { consultoriosFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
import { Container } from "@/components/ui/Container";
import { KeyTakeaways } from "@/components/ui/KeyTakeaways";
import { InlineFAQ } from "@/components/ui/InlineFAQ";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ShareButton } from "@/components/ui/ShareButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const page = seoPages.consultorios;

export const metadata: Metadata = buildMetadata(page);

const includes = [
  "Descripción del consultorio y del profesional",
  "Servicios y especialidades organizados por sección",
  "Fotografías del espacio y del equipo",
  "Ubicación con mapa integrado",
  "Horarios de atención",
  "Botón de WhatsApp visible en todo momento",
  "Preguntas frecuentes específicas del consultorio",
  "Enlaces a redes sociales existentes",
];

const benefits = [
  {
    number: "01",
    title: "Preparada para buscadores",
    body: "HTML semántico, metadata única y buenas prácticas técnicas de SEO desde el desarrollo.",
  },
  {
    number: "02",
    title: "Pensada para celular primero",
    body: "La mayoría de búsquedas locales ocurren en el teléfono, así que el diseño se construye mobile-first.",
  },
  {
    number: "03",
    title: "Contacto sin fricción",
    body: "WhatsApp como forma de contacto principal, además de teléfono y ubicación cuando aplican.",
  },
];

export default function ConsultoriosPage() {
  return (
    <>
      <ArticleSection className="pb-8 pt-8 sm:pb-10 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { name: "Inicio", path: "/" },
              { name: "Páginas web para consultorios", path: page.path },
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
          Un consultorio no necesita un sitio web genérico: necesita un lugar propio en internet
          donde un paciente pueda entender qué haces, dónde estás y cómo escribirte, sin depender
          únicamente de redes sociales o directorios de terceros.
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
              "Diseñamos páginas para consultorios y profesionales de salud en Costa Rica.",
              "Las construimos con enfoque mobile-first, velocidad y buenas prácticas SEO.",
              "Integramos WhatsApp como forma de contacto principal.",
              "Cada consultorio recibe una estructura adaptada a sus servicios, no una plantilla fija.",
            ]}
          />
        </div>
      </ArticleSection>

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Qué necesita este tipo de consultorio
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          La mayoría de consultorios en Costa Rica dependen hoy de Instagram, Facebook o de que un
          paciente los encuentre por recomendación. Eso funciona hasta cierto punto, pero no
          resuelve lo básico: mostrar de forma estable qué servicios ofreces, dónde estás y cómo
          contactarte, sin depender del algoritmo de una red social ajena.
        </p>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Qué puede incluir la página
        </h2>
        <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {includes.map((item) => (
            <li key={item} className="border-t border-line py-2.5 text-sm text-ink-800">
              {item}
            </li>
          ))}
        </ul>
      </ArticleSection>

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Solo redes sociales frente a un sitio propio
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          Las redes sociales son útiles para contenido y cercanía, pero no sustituyen una
          presencia web propia y estructurada.
        </p>
        <div
          role="region"
          aria-label="Comparación entre redes sociales y sitio propio"
          tabIndex={0}
          className="mt-6 overflow-x-auto border border-line bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
        >
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-line text-xs font-semibold uppercase tracking-wide text-ink-600">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Característica
                </th>
                <th scope="col" className="px-4 py-3">
                  Solo redes sociales
                </th>
                <th scope="col" className="px-4 py-3">
                  Sitio propio
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ["Información estable", "Limitada", "Sí"],
                ["Dominio propio", "No", "Sí"],
                ["SEO técnico", "Limitado", "Sí"],
                ["Control del contenido", "Parcial", "Alto"],
                ["Contacto por WhatsApp", "Sí", "Sí"],
              ].map(([feature, social, own]) => (
                <tr key={feature}>
                  <th scope="row" className="px-4 py-3 font-medium text-ink-900">
                    {feature}
                  </th>
                  <td className="px-4 py-3 text-ink-700">{social}</td>
                  <td className="px-4 py-3 font-medium text-accent-700">{own}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Beneficios
        </h2>
        <div className="mt-6 divide-y divide-line border-t border-b border-line sm:grid sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
          {benefits.map(({ number, title, body }) => (
            <div key={number} className="py-5 sm:px-6 sm:py-0">
              <span className="font-display text-xl text-ink-600">{number}</span>
              <h3 className="mt-2 font-display text-base font-semibold text-ink-950">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-line bg-surface p-5">
          <p className="text-sm text-ink-700">
            ¿Quieres una página así para tu consultorio?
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
          Cómo trabajamos
        </h2>
        <ol className="mt-6 max-w-2xl divide-y divide-line border-t border-b border-line">
          {[
            ["01", "Conversamos", "Nos escribes por WhatsApp y nos cuentas qué necesita tu consultorio."],
            ["02", "Recopilamos la información", "Servicios, fotografías, ubicación, contacto e información profesional."],
            ["03", "Diseñamos y desarrollamos", "Construimos una página rápida, profesional y adaptada a celulares."],
            ["04", "Publicamos", "Dejamos el sitio disponible en internet, preparado técnicamente para buscadores."],
          ].map(([number, title, body]) => (
            <li key={title} className="flex gap-5 py-5">
              <span className="font-display text-xl text-ink-600">{number}</span>
              <div>
                <p className="font-display text-base font-semibold text-ink-950">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Presencia en Google
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          Cada página se construye con buenas prácticas técnicas de SEO: HTML semántico, metadata
          única, velocidad y estructura clara. Eso facilita la indexación, pero ninguna empresa
          puede garantizar una posición específica en Google. Puedes ver el detalle en{" "}
          <Link href={seoPages.seo.path} className="font-medium text-accent-700 underline hover:text-accent-800">
            SEO para consultorios
          </Link>
          .
        </p>
      </ArticleSection>

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 max-w-2xl">
          <InlineFAQ items={consultoriosFaqs} />
        </div>
      </ArticleSection>

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-2xl font-semibold text-canvas sm:text-3xl">
            Hablemos sobre la página de tu consultorio
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-line">
            Cuéntanos qué necesita tu consultorio y te ayudamos a definir la página adecuada.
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
                label: "Páginas web para dentistas",
                href: seoPages.dentistas.path,
                description: "Sitios orientados a consultorios y clínicas dentales.",
              },
              {
                label: "Páginas web para psicólogos",
                href: seoPages.psicologos.path,
                description: "Presencia web profesional para consultorios de psicología.",
              },
              {
                label: "Páginas web para fisioterapeutas",
                href: seoPages.fisioterapeutas.path,
                description: "Sitios para consultorios de fisioterapia y rehabilitación.",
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
