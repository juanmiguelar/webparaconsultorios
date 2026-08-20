import type { Metadata } from "next";
import Link from "next/link";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { nutricionistasFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
import { Container } from "@/components/ui/Container";
import { KeyTakeaways } from "@/components/ui/KeyTakeaways";
import { InlineFAQ } from "@/components/ui/InlineFAQ";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ShareButton } from "@/components/ui/ShareButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const page = seoPages.nutricionistas;

export const metadata: Metadata = buildMetadata(page);

const services = [
  "Consulta nutricional general",
  "Planes de alimentación",
  "Seguimiento y control periódico",
  "Nutrición deportiva",
  "Consulta virtual",
];

export default function NutricionistasPage() {
  return (
    <>
      <ArticleSection className="pb-8 pt-8 sm:pb-10 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { name: "Inicio", path: "/" },
              { name: "Páginas web para consultorios", path: seoPages.consultorios.path },
              { name: "Nutricionistas", path: page.path },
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
          Quien busca un nutricionista suele comparar antes de decidir. Una página propia te
          permite explicar tus servicios y forma de trabajo con calma, en lugar de depender de una
          publicación antigua en redes sociales.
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
              "Presenta tus servicios de nutrición de forma organizada.",
              "Indica si atiendes de forma presencial, virtual o ambas.",
              "Evita afirmaciones sobre resultados individuales.",
              "WhatsApp como forma de contacto directa para agendar consulta.",
            ]}
          />
        </div>
      </ArticleSection>

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Qué necesita la web de un consultorio de nutrición
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          La decisión de empezar un proceso nutricional suele tomar tiempo. Antes de escribir,
          la persona quiere entender qué tipo de consulta ofreces, si atiendes de forma virtual y
          cómo se coordina la primera cita.
        </p>
        <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {[
            "Servicios que ofreces y en qué consisten",
            "Modalidad de atención (presencial, virtual o ambas)",
            "Formas de contacto y horarios",
            "Ubicación, si atiendes en consultorio físico",
            "Preguntas frecuentes sobre el proceso",
            "Enlaces a redes donde compartas contenido",
          ].map((item) => (
            <li key={item} className="border-t border-line py-2.5 text-sm text-ink-800">
              {item}
            </li>
          ))}
        </ul>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Servicios que suelen mostrarse
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {services.map((service) => (
            <li key={service} className="text-sm font-medium text-ink-900">
              {service}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-line bg-surface p-5">
          <p className="text-sm text-ink-700">
            ¿Quieres una página así para tu consultorio de nutrición?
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
        <h2 className="font-display text-lg font-semibold text-ink-950">
          Sobre las afirmaciones de resultados
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700">
          El contenido de tu página describe tus servicios y forma de trabajo. Evitamos
          afirmaciones sobre pérdida de peso u otros resultados individuales, que dependen de
          cada persona y no deberían prometerse en una página web.
        </p>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Presencia en Google
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          Aplicamos buenas prácticas técnicas de SEO para facilitar que tu consultorio aparezca
          en búsquedas relevantes de tu zona. No garantizamos posiciones específicas; más
          detalle en{" "}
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
          <InlineFAQ items={nutricionistasFaqs} />
        </div>
      </ArticleSection>

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-2xl font-semibold text-canvas sm:text-3xl">
            Dale a tu consultorio de nutrición una presencia propia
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
                label: "Páginas web para psicólogos",
                href: seoPages.psicologos.path,
                description: "El mismo enfoque, adaptado a consultorios de psicología.",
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
