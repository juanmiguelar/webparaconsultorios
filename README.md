# WebParaConsultorios

Landing page de una sola página para **WebParaConsultorios**, un servicio costarricense
de desarrollo de páginas web informativas para consultorios y profesionales de la
salud (dentistas, psicólogos, fisioterapeutas, nutricionistas, médicos especialistas y
clínicas pequeñas). El objetivo del sitio es generar confianza y dirigir toda
conversión hacia una cotización por WhatsApp.

Construido con Next.js (App Router), TypeScript, React y Tailwind CSS. Sin CMS, sin
base de datos y sin backend propio: es un sitio estático de contenido informativo.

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
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio en producción. Se usa para `metadataBase`, canonical, Open Graph, `sitemap.xml` y los datos estructurados (JSON-LD). |

Copia `.env.example` a `.env.local` y ajusta el valor cuando exista el dominio
definitivo:

```bash
cp .env.example .env.local
```

Mientras no se defina, el sitio usa `https://webparaconsultorios.com` como valor por
defecto (ver [src/config/site.ts](src/config/site.ts)).

## Project structure

```txt
src/
  app/            # Rutas, metadata, layout, robots.ts, sitemap.ts
  components/
    layout/       # Header, Footer
    sections/     # Secciones de la landing (Hero, Benefits, FAQ, etc.)
    ui/           # Componentes reutilizables (Button, WhatsAppButton, ...)
    seo/          # JSON-LD estructurado
  config/site.ts  # Configuración central del negocio (WhatsApp, fundadores, nav)
  lib/            # Utilidades (URL de WhatsApp, analytics, datos de FAQ)
```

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
2. Cambia `whatsapp.message` si el mensaje prellenado debe actualizarse.

Todos los botones de WhatsApp del sitio (header, hero, CTA final, botón flotante,
FAQ, footer) generan su enlace a partir de esta configuración mediante
[`src/lib/whatsapp.ts`](src/lib/whatsapp.ts), así que no es necesario editar ningún
componente individualmente.

## SEO configuration

- **Metadata** (title, description, canonical, Open Graph, Twitter, robots) se define
  en [`src/app/layout.tsx`](src/app/layout.tsx) mediante la API de metadata de
  Next.js.
- **Sitemap:** generado dinámicamente en [`src/app/sitemap.ts`](src/app/sitemap.ts).
- **robots.txt:** generado dinámicamente en [`src/app/robots.ts`](src/app/robots.ts).
- **Structured data (JSON-LD):** definido en
  [`src/components/seo/JsonLd.tsx`](src/components/seo/JsonLd.tsx) usando los schemas
  `ProfessionalService` y `FAQPage`. Solo incluye datos reales disponibles en el
  proyecto (no se inventan reviews, ratings, precios ni direcciones).
