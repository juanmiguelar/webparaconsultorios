import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Search, Smartphone } from "lucide-react";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { consultoriosFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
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
    icon: Search,
    title: "Preparada para buscadores",
    body: "HTML semántico, metadata única y buenas prácticas técnicas de SEO desde el desarrollo.",
  },
  {
    icon: Smartphone,
    title: "Pensada para celular primero",
    body: "La mayoría de búsquedas locales ocurren en el teléfono, así que el diseño se construye mobile-first.",
  },
  {
    icon: MessageCircle,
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

        <h1 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
          {page.h1}
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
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

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Qué necesita este tipo de consultorio
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          La mayoría de consultorios en Costa Rica dependen hoy de Instagram, Facebook o de que un
          paciente los encuentre por recomendación. Eso funciona hasta cierto punto, pero no
          resuelve lo básico: mostrar de forma estable qué servicios ofreces, dónde estás y cómo
          contactarte, sin depender del algoritmo de una red social ajena.
        </p>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Qué puede incluir la página
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </ArticleSection>

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Solo redes sociales frente a un sitio propio
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          Las redes sociales son útiles para contenido y cercanía, pero no sustituyen una
          presencia web propia y estructurada.
        </p>
        <div
          role="region"
          aria-label="Comparación entre redes sociales y sitio propio"
          tabIndex={0}
          className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-500">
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
            <tbody className="divide-y divide-slate-100">
              {[
                ["Información estable", "Limitada", "Sí"],
                ["Dominio propio", "No", "Sí"],
                ["SEO técnico", "Limitado", "Sí"],
                ["Control del contenido", "Parcial", "Alto"],
                ["Contacto por WhatsApp", "Sí", "Sí"],
              ].map(([feature, social, own]) => (
                <tr key={feature}>
                  <th scope="row" className="px-4 py-3 font-medium text-navy-900">
                    {feature}
                  </th>
                  <td className="px-4 py-3 text-slate-600">{social}</td>
                  <td className="px-4 py-3 font-medium text-teal-700">{own}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">Beneficios</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {benefits.map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-navy-950">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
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
          Cómo trabajamos
        </h2>
        <ol className="mt-6 max-w-2xl space-y-4">
          {[
            ["Conversamos", "Nos escribes por WhatsApp y nos cuentas qué necesita tu consultorio."],
            ["Recopilamos la información", "Servicios, fotografías, ubicación, contacto e información profesional."],
            ["Diseñamos y desarrollamos", "Construimos una página rápida, profesional y adaptada a celulares."],
            ["Publicamos", "Dejamos el sitio disponible en internet, preparado técnicamente para buscadores."],
          ].map(([title, body], index) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-white">
                {index + 1}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-navy-950">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Presencia en Google
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          Cada página se construye con buenas prácticas técnicas de SEO: HTML semántico, metadata
          única, velocidad y estructura clara. Eso facilita la indexación, pero ninguna empresa
          puede garantizar una posición específica en Google. Puedes ver el detalle en{" "}
          <Link href={seoPages.seo.path} className="font-medium text-teal-700 underline hover:text-teal-800">
            SEO para consultorios
          </Link>
          .
        </p>
      </ArticleSection>

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 max-w-3xl">
          <InlineFAQ items={consultoriosFaqs} />
        </div>
      </ArticleSection>

      <ArticleSection>
        <div className="rounded-3xl bg-navy-950 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Hablemos sobre la página de tu consultorio
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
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
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
        <h2 className="font-display text-xl font-bold text-navy-950">Páginas relacionadas</h2>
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
