import { siteConfig } from "@/config/site";
import { faqs } from "@/lib/faq-data";

function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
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
}

function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function JsonLd() {
  const schemas = [organizationSchema(), faqSchema()];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
