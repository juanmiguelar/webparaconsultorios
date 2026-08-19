import type { Metadata } from "next";
import Link from "next/link";
import { Apple, CheckCircle2, ClipboardList, EyeOff } from "lucide-react";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { nutricionistasFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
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

        <h1 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
          {page.h1}
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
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

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Qué necesita la web de un consultorio de nutrición
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          La decisión de empezar un proceso nutricional suele tomar tiempo. Antes de escribir,
          la persona quiere entender qué tipo de consulta ofreces, si atiendes de forma virtual y
          cómo se coordina la primera cita.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            "Servicios que ofreces y en qué consisten",
            "Modalidad de atención (presencial, virtual o ambas)",
            "Formas de contacto y horarios",
            "Ubicación, si atiendes en consultorio físico",
            "Preguntas frecuentes sobre el proceso",
            "Enlaces a redes donde compartas contenido",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </ArticleSection>

      <ArticleSection>
        <div className="flex items-start gap-3">
          <Apple className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
              Servicios que suelen mostrarse
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {services.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-navy-900"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm text-slate-600">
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

      <ArticleSection tone="slate">
        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5">
          <EyeOff className="mt-0.5 size-5 shrink-0 text-navy-800" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-bold text-navy-950">
              Sobre las afirmaciones de resultados
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              El contenido de tu página describe tus servicios y forma de trabajo. Evitamos
              afirmaciones sobre pérdida de peso u otros resultados individuales, que dependen de
              cada persona y no deberían prometerse en una página web.
            </p>
          </div>
        </div>
      </ArticleSection>

      <ArticleSection>
        <div className="flex items-start gap-3">
          <ClipboardList className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
              Presencia en Google
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
              Aplicamos buenas prácticas técnicas de SEO para facilitar que tu consultorio aparezca
              en búsquedas relevantes de tu zona. No garantizamos posiciones específicas; más
              detalle en{" "}
              <Link href={seoPages.seo.path} className="font-medium text-teal-700 underline hover:text-teal-800">
                SEO para consultorios
              </Link>
              .
            </p>
          </div>
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 max-w-3xl">
          <InlineFAQ items={nutricionistasFaqs} />
        </div>
      </ArticleSection>

      <ArticleSection>
        <div className="rounded-3xl bg-navy-950 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Dale a tu consultorio de nutrición una presencia propia
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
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
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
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
