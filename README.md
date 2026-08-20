# WebParaConsultorios

Sitio de **WebParaConsultorios**, un servicio costarricense de desarrollo de páginas
web informativas para consultorios y profesionales de la salud (dentistas,
psicólogos, fisioterapeutas, nutricionistas, médicos especialistas y clínicas
pequeñas). El objetivo del sitio es generar confianza y dirigir toda conversión hacia
una cotización por WhatsApp.

Construido con Next.js (App Router), TypeScript, React y Tailwind CSS. Sin CMS, sin
base de datos y sin backend propio: es un sitio estático de contenido informativo,
organizado como una landing principal más un pequeño clúster de páginas SEO
(hub-and-spoke).

## Requirements

- Node.js 20 o superior
- npm

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

Verifica tipos y lint antes de un deploy:

```bash
npm run lint
npx tsc --noEmit
```

## Cloudflare

El sitio se despliega en **Cloudflare Workers** usando el adaptador oficial
[`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare), que es actualmente la
integración recomendada para ejecutar Next.js en Cloudflare (sustituye a la antigua
integración de Cloudflare Pages basada en `@cloudflare/next-on-pages`).

### Cloudflare preview

Construye el sitio con OpenNext y sírvelo localmente sobre el runtime de Workers
(`workerd`):

```bash
npm run preview
```

### Cloudflare deploy

```bash
npm run deploy
```

Esto ejecuta `next build`, empaqueta el resultado con OpenNext y publica el Worker con
Wrangler. También puedes conectar el repositorio directamente en el dashboard de
Cloudflare Workers para despliegues automáticos en cada push.

La configuración de Wrangler vive en [wrangler.jsonc](wrangler.jsonc) y la del
adaptador en [open-next.config.ts](open-next.config.ts).

## Environment variables

| Variable | Descripción |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio en producción. Se usa para `metadataBase`, canonical, Open Graph, `sitemap.xml`, `llms.txt` y los datos estructurados (JSON-LD). |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | ID de medición de Google Analytics 4 (`G-XXXXXXXXXX`). Si se deja vacío, **no se carga ningún script de analítica**. |
| `GOOGLE_SITE_VERIFICATION` | Token de verificación de Google Search Console (método de meta tag HTML). Si se deja vacío, no se renderiza la meta tag. |

Copia `.env.example` a `.env.local` y ajusta los valores según el entorno:

```bash
cp .env.example .env.local
```

Mientras `NEXT_PUBLIC_SITE_URL` no se defina, el sitio usa
`https://webparaconsultorios.com` como valor por defecto (ver
[src/config/site.ts](src/config/site.ts)). En producción, definirla correctamente es
importante: todas las URLs absolutas (sitemap, canonical, JSON-LD, `llms.txt`) se
construyen a partir de esta variable.

## Project structure

```txt
src/
  app/
    (marketing)/               # Root layout con Header/Footer/StickyWhatsApp/GA4 —
      layout.tsx                # todas las páginas reales del sitio viven aquí
      page.tsx                  # Homepage
      paginas-web-consultorios/ # Hub del clúster de desarrollo web
      paginas-web-dentistas/    # Spoke
      paginas-web-psicologos/   # Spoke
      paginas-web-fisioterapeutas/ # Spoke
      paginas-web-nutricionistas/  # Spoke
      seo-consultorios/         # Página del clúster de visibilidad
      politica-privacidad/      # Legal
      terminos/                 # Legal
    (demo)/                    # Root layout DISTINTO (sin Header/Footer propios) —
      layout.tsx                 # solo un banner "Concepto demostrativo" + noindex
      demo/dental/               # Demo ficticia: página de un consultorio dental
      demo/psicologia/           # Demo ficticia: página de un consultorio de psicología
    robots.ts / sitemap.ts     # SEO técnico (fuera de los grupos, aplican a todo el sitio)
    llms.txt/route.ts          # Resumen del sitio para herramientas de IA
  components/
    demo/DemoSite.tsx  # Plantilla del sitio ficticio usada por /demo/* y por las
                        # previews reales embebidas en Hero/Features
    layout/       # Header, Footer
    sections/     # Secciones de la landing (Hero, Benefits, FAQ, etc.)
    ui/           # Componentes reutilizables (Button, WhatsAppButton,
                  # Breadcrumbs, KeyTakeaways, InlineFAQ, ShareButton,
                  # StickyWhatsApp, ArticleSection, RelatedLinks, MediaFrame, ...)
    seo/          # OrganizationSchema, FAQSchema, BreadcrumbSchema
  config/
    site.ts       # Configuración central del negocio (WhatsApp, fundadores, nav)
    seo-pages.ts  # Fuente única de verdad de las páginas indexables (título,
                  # descripción, H1, intención de búsqueda, prioridad de sitemap)
  lib/            # whatsapp.ts, seo.ts (metadata builder), analytics.ts,
                  # faq-data.ts, demo-data.ts, text.ts
scripts/
  seo-audit.mjs   # Auditoría estática de src/config/seo-pages.ts (npm run seo:audit)
```

Las páginas bajo `/demo/*` son conceptos ilustrativos (negocios ficticios, sin
testimonios ni datos reales), marcadas `noindex` y excluidas del sitemap — se usan
como evidencia visual real del producto, no como screenshots o clientes reales.

## Updating business information

Toda la información del negocio (nombre, número de WhatsApp, mensaje prellenado,
navegación y fundadores) está centralizada en
[`src/config/site.ts`](src/config/site.ts). Edita ese archivo; los componentes lo
consumen automáticamente y no hay datos duplicados en otros lugares.

Las preguntas frecuentes viven en [`src/lib/faq-data.ts`](src/lib/faq-data.ts) y
alimentan tanto la sección de FAQ como el `FAQPage` structured data.

## Updating the WhatsApp number

1. Cambia `whatsapp.number` en [`src/config/site.ts`](src/config/site.ts) (solo
   dígitos, con código de país, sin espacios ni símbolos).
2. Cambia `whatsapp.message` si el mensaje prellenado por defecto debe actualizarse.

Todos los botones de WhatsApp del sitio generan su enlace a partir de esta
configuración mediante [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts), así que no es
necesario editar ningún componente individualmente. Las páginas SEO (dentistas,
psicólogos, etc.) pasan un `whatsappMessage` levemente contextualizado definido en
cada entrada de [`src/config/seo-pages.ts`](src/config/seo-pages.ts) — edítalo ahí si
quieres ajustar ese mensaje por página.

## SEO architecture

El sitio sigue un modelo hub-and-spoke conservador: la homepage más un clúster de
desarrollo web (`/paginas-web-consultorios` como hub, con 4 spokes por especialidad) y
un clúster de visibilidad (`/seo-consultorios`).

```txt
/  (homepage: marca + servicio general)
├── /paginas-web-consultorios   (hub)
│     ├── /paginas-web-dentistas
│     ├── /paginas-web-psicologos
│     ├── /paginas-web-fisioterapeutas
│     └── /paginas-web-nutricionistas
└── /seo-consultorios
```

Cada página indexable se define una sola vez en
[`src/config/seo-pages.ts`](src/config/seo-pages.ts): ruta, intención de búsqueda,
título, descripción, H1 y prioridad de sitemap. `sitemap.ts`, el footer, `llms.txt` y
cada `page.tsx` leen de ahí — no hay metadata duplicada a mano.

Antes de agregar una página nueva al clúster, ejecuta:

```bash
npm run seo:audit
```

Revisa duplicados de title/description/H1/path y URLs mal formadas (mayúsculas,
guiones bajos, números arbitrarios) en esa configuración. Es una revisión estática y
ligera, no un crawler.

**`/page/*`:** se auditó el proyecto y esa ruta no existe ni se generó nunca (no viene
de una paginación o versión anterior). Cualquier URL bajo `/page/` devuelve 404 de
forma nativa — no se creó la ruta artificialmente solo para poder marcarla
`noindex`.

## SEO configuration

- **Metadata por página:** cada ruta indexable exporta su propio `title`/`description`
  únicos vía [`src/lib/seo.ts`](src/lib/seo.ts) (`buildMetadata`), que lee de
  `seo-pages.ts` y resuelve canonical y Open Graph con la API de metadata de Next.js.
  El H1 de cada página es distinto de su `<title>` (relacionados, no idénticos).
- **Sitemap:** generado dinámicamente en [`src/app/sitemap.ts`](src/app/sitemap.ts) a
  partir de `seo-pages.ts`. Solo incluye páginas indexables con URLs 200; no hay
  fechas `lastModified` inventadas.
- **robots.txt:** generado dinámicamente en [`src/app/robots.ts`](src/app/robots.ts),
  declara el sitemap con la URL absoluta del dominio configurado.
- **Structured data (JSON-LD):** repartido en componentes enfocados dentro de
  [`src/components/seo/`](src/components/seo):
  - `OrganizationSchema` (`ProfessionalService`, en el layout raíz — no `LocalBusiness`
    porque no hay una dirección física pública que publicar todavía).
  - `FAQSchema`, renderizado junto al FAQ visible de cada página (mismo array de datos
    para ambos, nunca uno inventado aparte).
  - `BreadcrumbSchema`, renderizado por el componente visible `Breadcrumbs` con la
    misma lista de rutas.
  - Nada de esto promete FAQ rich snippets: Google los retiró de Search en 2026. Se
    mantiene únicamente como marcado semántico válido de Schema.org.
- **Breadcrumbs:** visibles y semánticos en cada página interna
  ([`src/components/ui/Breadcrumbs.tsx`](src/components/ui/Breadcrumbs.tsx)), usan
  siempre las URLs canónicas.
- **Interlinking:** cada spoke enlaza de vuelta al hub y a `/seo-consultorios` con
  anchor text descriptivo (nunca "clic aquí"); el hub enlaza a los 4 spokes; la
  homepage enlaza al clúster desde la sección "Para quién es" y desde la sección de
  SEO.

## Analytics (GA4)

Integrado con el paquete oficial `@next/third-parties/google`
(`<GoogleAnalytics gaId={...} />` en [`src/app/layout.tsx`](src/app/layout.tsx)).

- Si `NEXT_PUBLIC_GA_MEASUREMENT_ID` no está definido, **no se carga ningún script** —
  cero JavaScript de analítica en el bundle.
- Todo el tracking pasa por una sola función:
  [`trackEvent`](src/lib/analytics.ts), que llama a `window.gtag` cuando existe y no
  hace nada si no. Nunca envía PII (nombre, correo, teléfono del visitante ni el
  contenido del mensaje).
- Eventos implementados:
  - `whatsapp_click` con `source`: `header`, `hero`, `process`, `content` (CTAs dentro
    del cuerpo de las páginas SEO), `faq`, `final_cta`, `floating_button` (pastilla de
    escritorio) y `mobile_sticky` (barra fija inferior en móvil).
  - `share_click`, desde el botón "Compartir" de las páginas SEO
    ([`ShareButton`](src/components/ui/ShareButton.tsx)).

## Google Search Console

El código ya está listo para verificación por meta tag; falta la parte manual:

1. Desplegar producción con `NEXT_PUBLIC_SITE_URL` apuntando al dominio final.
2. Crear la propiedad en [Google Search Console](https://search.google.com/search-console).
3. Copiar el token de verificación (método "etiqueta HTML") y definir
   `GOOGLE_SITE_VERIFICATION` en el entorno de producción.
4. Volver a desplegar para que la meta tag `google-site-verification` salga en el
   `<head>`.
5. Confirmar que Search Console marque la propiedad como verificada.
6. Abrir **Sitemaps** y enviar `sitemap.xml`.
7. Revisar que Google lo procese sin errores.
8. Usar **Inspección de URLs** sobre la homepage y el hub para confirmar indexabilidad.

Nadie en este repositorio puede confirmar que el sitemap fue enviado o que la
propiedad está verificada sin acceso autenticado a esa cuenta de Search Console — eso
queda como paso manual tuyo.

## LLMS.txt

`/llms.txt` se genera dinámicamente en
[`src/app/llms.txt/route.ts`](src/app/llms.txt/route.ts) siguiendo el formato de
[llmstxt.org](https://llmstxt.org). Es una convención emergente y **no** un factor de
ranking oficial de Google — se mantiene como ayuda de descubrimiento para
herramientas de IA, nada más.

## Legal

`/politica-privacidad` y `/terminos` describen honestamente lo que el sitio hace hoy
(sin base de datos propia, GA4 opcional, enlaces a WhatsApp). **No son documentos
legales definitivos**: revísalos con asesoría legal antes de depender de ellos para
cumplimiento normativo.
