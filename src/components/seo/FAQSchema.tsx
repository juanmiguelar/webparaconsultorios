import type { FaqItem } from "@/lib/faq-data";

/**
 * Google dropped FAQ rich results in Search as of 2026 — this schema does
 * NOT produce accordions in Google. It's kept purely as Schema.org-valid
 * semantic markup, and only for FAQ content that is genuinely visible on
 * the same page (same array powers both), never a duplicated/invented set.
 */
export function FAQSchema({ items }: { items: FaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
