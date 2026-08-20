import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: `Condiciones de uso del sitio de ${siteConfig.name}.`,
  alternates: { canonical: "/terminos" },
};

export default function TermsPage() {
  return (
    <ArticleSection className="pb-16 pt-8 sm:pt-10">
      <Breadcrumbs
        items={[
          { name: "Inicio", path: "/" },
          { name: "Términos de uso", path: "/terminos" },
        ]}
      />

      <h1 className="mt-6 font-display text-3xl font-semibold text-ink-950 sm:text-4xl">
        Términos de uso
      </h1>
      <p className="mt-2 text-sm text-ink-600">Última actualización: agosto de 2026.</p>

      <div className="mt-10 max-w-prose space-y-8 text-sm leading-relaxed text-ink-700">
        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Sobre este sitio
          </h2>
          <p className="mt-3">
            Este sitio es informativo. Describe los servicios de desarrollo web de{" "}
            {siteConfig.name} para consultorios y profesionales de la salud en Costa
            Rica. No es una plataforma de venta en línea ni procesa pagos: las
            cotizaciones y acuerdos de trabajo se conversan directamente por
            WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Propiedad intelectual
          </h2>
          <p className="mt-3">
            El contenido, diseño y código de este sitio pertenecen a{" "}
            {siteConfig.name}, salvo donde se indique lo contrario. Las páginas de
            demostración (bajo <code>/demo/</code>) representan conceptos ilustrativos
            y no clientes reales.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Enlaces externos
          </h2>
          <p className="mt-3">
            Este sitio enlaza a servicios externos como WhatsApp y LinkedIn. No
            somos responsables del contenido o las prácticas de privacidad de esos
            servicios.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Cotizaciones
          </h2>
          <p className="mt-3">
            La información de este sitio no constituye una cotización ni un
            contrato. Los precios, alcances y tiempos de entrega se acuerdan
            directamente con cada consultorio a través de WhatsApp, según sus
            necesidades específicas.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Limitación de responsabilidad
          </h2>
          <p className="mt-3">
            Hacemos un esfuerzo razonable por mantener este sitio preciso y
            disponible, pero no garantizamos que esté libre de errores o
            interrupciones en todo momento. El uso del sitio es bajo tu propio
            criterio.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">Cambios</h2>
          <p className="mt-3">
            Podemos actualizar estos términos ocasionalmente. La fecha de la última
            actualización aparece al inicio de esta página.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">Contacto</h2>
          <p className="mt-3">
            Para preguntas sobre estos términos, escríbenos por WhatsApp desde el
            enlace en el pie de página.
          </p>
        </section>
      </div>
    </ArticleSection>
  );
}
