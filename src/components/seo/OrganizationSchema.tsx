import { siteConfig } from "@/config/site";

/**
 * ProfessionalService, not LocalBusiness: we don't have a public physical
 * address to publish, and LocalBusiness without one means inventing data.
 * Switch this to LocalBusiness once siteConfig gains a real address.
 */
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    telephone: `+${siteConfig.whatsapp.number}`,
    areaServed: {
      "@type": "Country",
      name: "Costa Rica",
    },
    knowsAbout: [
      "Desarrollo web",
      "Diseño web para consultorios",
      "SEO técnico",
      "Presencia digital para profesionales de la salud",
    ],
    founder: siteConfig.founders.map((founder) => ({
      "@type": "Person",
      name: founder.name,
      sameAs: [founder.linkedin, founder.website].filter(
        (value): value is string => Boolean(value)
      ),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
