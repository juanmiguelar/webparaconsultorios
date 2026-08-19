import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, EyeOff, Heart, Video } from "lucide-react";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { psicologosFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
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

        <h1 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
          {page.h1}
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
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

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Qué necesita la web de un consultorio de psicología
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          A diferencia de otros consultorios, aquí la confianza se construye principalmente con
          claridad y sobriedad: quién eres, cómo trabajas y cómo se coordina una primera consulta.
          No se trata de vender un resultado, sino de bajar la incertidumbre de dar el primer
          paso.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            "Descripción de tu enfoque o forma de trabajo",
            "Modalidades de consulta disponibles",
            "Formas de contacto (WhatsApp, y ubicación si aplica)",
            "Horarios de atención",
            "Preguntas frecuentes sobre el proceso de consulta",
            "Enlaces a redes profesionales, si las utilizas",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Modalidades de consulta
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {modalities.map(({ title, body }) => (
            <div key={title} className="rounded-2xl border border-slate-200 p-5">
              <Video className="size-5 text-teal-700" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-semibold text-navy-950">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-600">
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

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Sobre las afirmaciones clínicas
        </h2>
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5">
          <EyeOff className="mt-0.5 size-5 shrink-0 text-navy-800" aria-hidden="true" />
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
            WebParaConsultorios es una empresa de tecnología, no un servicio de salud. El
            contenido de tu página describe tu forma de trabajo y tus servicios; no incluye
            promesas de resultados terapéuticos ni contenido que deba ser revisado por un colegio
            profesional.
          </p>
        </div>
      </ArticleSection>

      <ArticleSection>
        <div className="flex items-start gap-3">
          <Heart className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
              Presencia en Google
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
              Construimos la página con buenas prácticas técnicas de SEO para facilitar que
              aparezca en búsquedas relevantes de tu zona. No garantizamos posiciones específicas;
              más detalle en{" "}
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
          <InlineFAQ items={psicologosFaqs} />
        </div>
      </ArticleSection>

      <ArticleSection>
        <div className="rounded-3xl bg-navy-950 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Dale a tu consultorio una presencia clara en internet
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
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
