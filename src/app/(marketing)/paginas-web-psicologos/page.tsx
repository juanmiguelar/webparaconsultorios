import type { Metadata } from "next";
import Link from "next/link";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { psicologosFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
import { Container } from "@/components/ui/Container";
import { KeyTakeaways } from "@/components/ui/KeyTakeaways";
import { InlineFAQ } from "@/components/ui/InlineFAQ";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ShareButton } from "@/components/ui/ShareButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const page = seoPages.psicologos;

export const metadata: Metadata = buildMetadata(page);

const modalities = [
  { title: "Consulta presencial", body: "Con ubicación y mapa disponibles en la página." },
  { title: "Consulta virtual", body: "Indicando la plataforma o forma en que se coordina la sesión." },
  { title: "Modalidad mixta", body: "Presencial y virtual, dejando que la persona elija lo que le funcione." },
];

export default function PsicologosPage() {
  return (
    <>
      <ArticleSection className="pb-8 pt-8 sm:pb-10 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { name: "Inicio", path: "/" },
              { name: "Páginas web para consultorios", path: seoPages.consultorios.path },
              { name: "Psicólogos", path: page.path },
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
          Buscar apoyo psicológico suele ser una decisión que toma tiempo. Antes de escribir,
          muchas personas quieren entender tu forma de trabajo, tus modalidades de consulta y cómo
          contactarte, sin presión y con información clara.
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
              "Presenta tu enfoque y forma de trabajo sin afirmaciones clínicas.",
              "Muestra modalidades de consulta: presencial, virtual o ambas.",
              "WhatsApp como forma de contacto discreta y directa.",
              "Tú decides cuánta información publicar sobre tu práctica.",
            ]}
          />
        </div>
      </ArticleSection>

      <ArticleSection tone="surface">
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Qué necesita la web de un consultorio de psicología
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          A diferencia de otros consultorios, aquí la confianza se construye principalmente con
          claridad y sobriedad: quién eres, cómo trabajas y cómo se coordina una primera consulta.
          No se trata de vender un resultado, sino de bajar la incertidumbre de dar el primer
          paso.
        </p>
        <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {[
            "Descripción de tu enfoque o forma de trabajo",
            "Modalidades de consulta disponibles",
            "Formas de contacto (WhatsApp, y ubicación si aplica)",
            "Horarios de atención",
            "Preguntas frecuentes sobre el proceso de consulta",
            "Enlaces a redes profesionales, si las utilizas",
          ].map((item) => (
            <li key={item} className="border-t border-line py-2.5 text-sm text-ink-800">
              {item}
            </li>
          ))}
        </ul>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Modalidades de consulta
        </h2>
        <div className="mt-6 divide-y divide-line border-t border-b border-line sm:grid sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
          {modalities.map(({ title, body }) => (
            <div key={title} className="py-5 sm:px-6 sm:py-0">
              <h3 className="font-display text-base font-semibold text-ink-950">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-line bg-canvas p-5">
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
          Sobre las afirmaciones clínicas
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-700">
          WebParaConsultorios es una empresa de tecnología, no un servicio de salud. El
          contenido de tu página describe tu forma de trabajo y tus servicios; no incluye
          promesas de resultados terapéuticos ni contenido que deba ser revisado por un colegio
          profesional.
        </p>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">
          Presencia en Google
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-700">
          Construimos la página con buenas prácticas técnicas de SEO para facilitar que
          aparezca en búsquedas relevantes de tu zona. No garantizamos posiciones específicas;
          más detalle en{" "}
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
          <InlineFAQ items={psicologosFaqs} />
        </div>
      </ArticleSection>

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-2xl font-semibold text-canvas sm:text-3xl">
            Dale a tu consultorio una presencia clara en internet
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-line">
            Cuéntanos cómo trabajas y armamos una página adecuada para tu consultorio.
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
                label: "Páginas web para fisioterapeutas",
                href: seoPages.fisioterapeutas.path,
                description: "El mismo enfoque, adaptado a consultorios de fisioterapia.",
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
