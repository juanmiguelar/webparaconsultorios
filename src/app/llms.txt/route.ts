import { siteConfig } from "@/config/site";
import { seoPages, specialtyPages } from "@/config/seo-pages";
import { capitalize } from "@/lib/text";

export const dynamic = "force-static";

/**
 * llms.txt (llmstxt.org) — an emerging, non-official convention for giving
 * AI tools a concise, structured summary of a site. It is NOT a Google
 * ranking signal; treat it as a discoverability nice-to-have only.
 */
export function GET() {
  const url = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Servicios",
    "",
    `- [Páginas web para consultorios](${url(seoPages.consultorios.path)}): Página principal del servicio de desarrollo web para consultorios y profesionales de la salud.`,
    ...specialtyPages.map(
      (page) => `- [${capitalize(page.primaryTopic)}](${url(page.path)}): ${page.description}`
    ),
    `- [SEO para consultorios](${url(seoPages.seo.path)}): ${seoPages.seo.description}`,
    "",
    "## Contacto",
    "",
    `- [${siteConfig.name}](${url("/")})`,
    `- WhatsApp: https://wa.me/${siteConfig.whatsapp.number}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
