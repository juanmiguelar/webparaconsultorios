import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MapPin, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { seoPages } from "@/config/seo-pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { dentistasFaqs } from "@/lib/faq-data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";
import { KeyTakeaways } from "@/components/ui/KeyTakeaways";
import { InlineFAQ } from "@/components/ui/InlineFAQ";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ShareButton } from "@/components/ui/ShareButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const page = seoPages.dentistas;

export const metadata: Metadata = buildMetadata(page);

const treatments = [
  "Odontología general",
  "Ortodoncia",
  "Estética dental",
  "Endodoncia",
  "Cirugía oral",
  "Odontopediatría",
];

const benefits = [
  {
    icon: Sparkles,
    title: "Tratamientos organizados",
    body: "Cada tratamiento en su propia sección, en lugar de un solo párrafo con todo mezclado.",
  },
  {
    icon: MapPin,
    title: "Ubicación clara",
    body: "Mapa y dirección visibles para pacientes que buscan un consultorio cercano.",
  },
  {
    icon: ShieldCheck,
    title: "Confianza antes de la cita",
    body: "Información del profesional y del consultorio disponible antes del primer contacto.",
  },
];

export default function DentistasPage() {
  return (
    <>
      <ArticleSection className="pb-8 pt-8 sm:pb-10 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { name: "Inicio", path: "/" },
              { name: "Páginas web para consultorios", path: seoPages.consultorios.path },
              { name: "Dentistas", path: page.path },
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
          Un paciente que busca un dentista suele revisar varias opciones antes de decidir. Una
          página propia te permite mostrar tratamientos, ubicación y forma de contacto con
          claridad, en lugar de depender solo de lo que aparece en redes sociales o directorios.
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
              "Organiza tus tratamientos y especialidades en secciones claras.",
              "Muestra ubicación, horarios y WhatsApp de forma visible.",
              "Funciona bien tanto para un consultorio individual como para una clínica con varios profesionales.",
              "Se construye con buenas prácticas técnicas de SEO desde el inicio.",
            ]}
          />
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Qué necesita la web de un consultorio dental
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          Antes de escribir, muchos pacientes revisan si el consultorio ofrece el tratamiento que
          buscan, dónde queda y si es fácil contactarlo. Cuando esa información está dispersa entre
          publicaciones antiguas de Instagram o no existe en ningún lado, el consultorio pierde
          pacientes que sí estaban buscando activamente.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            "Tratamientos y especialidades que ofrece el consultorio",
            "Información del profesional o del equipo",
            "Ubicación con mapa integrado",
            "Horarios de atención",
            "Botón de WhatsApp para agendar o consultar",
            "Fotografías del consultorio (si están disponibles)",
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
          Tratamientos que suelen mostrarse
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          Cada consultorio ofrece una combinación distinta. Estos son ejemplos comunes que pueden
          organizarse como secciones independientes:
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {treatments.map((treatment) => (
            <li
              key={treatment}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-navy-900"
            >
              {treatment}
            </li>
          ))}
        </ul>
      </ArticleSection>

      <ArticleSection tone="slate">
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-600">
            ¿Quieres una página así para tu consultorio dental?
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
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Pensada también para el celular
        </h2>
        <div className="mt-4 flex items-start gap-3">
          <Smartphone className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
          <p className="max-w-2xl leading-relaxed text-slate-600">
            La mayoría de búsquedas de &ldquo;dentista cerca de mí&rdquo; ocurren desde el teléfono. El sitio
            se construye mobile-first: el botón de WhatsApp, el mapa y los tratamientos se ven bien
            sin necesidad de hacer zoom ni desplazarse horizontalmente.
          </p>
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Presencia en Google
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          Aplicamos buenas prácticas técnicas de SEO para facilitar que tu consultorio aparezca en
          búsquedas relevantes. No prometemos una posición específica; puedes ver el detalle en{" "}
          <Link href={seoPages.seo.path} className="font-medium text-teal-700 underline hover:text-teal-800">
            SEO para consultorios
          </Link>
          .
        </p>
      </ArticleSection>

      <ArticleSection>
        <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 max-w-3xl">
          <InlineFAQ items={dentistasFaqs} />
        </div>
      </ArticleSection>

      <ArticleSection tone="slate">
        <div className="rounded-3xl bg-navy-950 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Lleva tu consultorio dental a internet
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Cuéntanos qué tratamientos ofreces y armamos una página adecuada para tu consultorio.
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
