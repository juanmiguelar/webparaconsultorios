import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { InlineFAQ } from "@/components/ui/InlineFAQ";
import { faqs } from "@/lib/faq-data";

export function FAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Lo que normalmente nos preguntan"
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <InlineFAQ items={faqs} />
        </div>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton label="Escríbenos por WhatsApp" source="faq" />
        </div>
      </Container>
    </section>
  );
}
