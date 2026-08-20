import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleSection } from "@/components/ui/ArticleSection";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo ${siteConfig.name} maneja la información al visitar este sitio.`,
  alternates: { canonical: "/politica-privacidad" },
};

export default function PrivacyPolicyPage() {
  return (
    <ArticleSection className="pb-16 pt-8 sm:pt-10">
      <Breadcrumbs
        items={[
          { name: "Inicio", path: "/" },
          { name: "Política de privacidad", path: "/politica-privacidad" },
        ]}
      />

      <h1 className="mt-6 font-display text-3xl font-semibold text-ink-950 sm:text-4xl">
        Política de privacidad
      </h1>
      <p className="mt-2 text-sm text-ink-600">Última actualización: agosto de 2026.</p>

      <div className="mt-10 max-w-prose space-y-8 text-sm leading-relaxed text-ink-700">
        <p>
          Esta política explica, de forma simple, qué ocurre con la información al
          visitar el sitio de {siteConfig.name}. {siteConfig.name} es un pequeño
          negocio costarricense; este sitio es informativo y no requiere que crees
          una cuenta ni que llenes formularios para usarlo.
        </p>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Qué información se recopila
          </h2>
          <p className="mt-3">
            Este sitio no tiene formularios de contacto ni cuentas de usuario, por lo
            que no recopilamos directamente tu nombre, correo o teléfono a través de
            él. Cuando el sitio incluye Google Analytics (solo si está activo en el
            momento en que lo visitas), Google recopila datos de uso estándar, como
            páginas visitadas, dispositivo aproximado y ubicación general. Nosotros no
            recibimos tu nombre, correo ni ningún dato que te identifique
            personalmente a través de esas mediciones.
          </p>
          <p className="mt-3">
            El sitio también registra, de forma anónima, cuándo se hace clic en un
            botón de WhatsApp o en el botón de compartir, únicamente para entender qué
            partes del sitio se usan más. Estos eventos no incluyen tu nombre, tu
            número de teléfono ni el contenido de ningún mensaje.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            WhatsApp
          </h2>
          <p className="mt-3">
            Los botones de WhatsApp de este sitio te llevan directamente a la
            aplicación o web de WhatsApp, con un mensaje ya escrito que puedes editar
            antes de enviarlo. Esa conversación ocurre en WhatsApp, no en este sitio, y
            está sujeta a la política de privacidad de WhatsApp/Meta. Nosotros vemos
            los mensajes que decidas enviarnos, igual que en cualquier conversación de
            WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Analítica (Google Analytics)
          </h2>
          <p className="mt-3">
            Si Google Analytics está activo, puede utilizar cookies o
            identificadores similares para distinguir visitas. Puedes bloquear estas
            cookies desde la configuración de tu navegador sin que eso afecte tu
            capacidad de usar el sitio.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Qué no hacemos
          </h2>
          <p className="mt-3">
            No vendemos información a terceros, no tenemos una base de datos de
            visitantes y no usamos la información del sitio para nada distinto a
            entender su uso y mejorar el contenido.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">
            Cambios a esta política
          </h2>
          <p className="mt-3">
            Podemos actualizar esta política si cambia algo sobre cómo funciona el
            sitio. La fecha de la última actualización aparece al inicio de esta
            página.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink-950">Contacto</h2>
          <p className="mt-3">
            Si tienes preguntas sobre esta política, puedes escribirnos por WhatsApp
            desde el enlace en el pie de página.
          </p>
        </section>
      </div>
    </ArticleSection>
  );
}
