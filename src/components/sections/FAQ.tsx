import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { faqs } from "@/lib/faq-data";

export function FAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Lo que normalmente nos preguntan"
        />

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((faq) => (
            <details key={faq.question} className="group px-6 py-5 first:rounded-t-2xl last:rounded-b-2xl open:bg-slate-50/60">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm">
                {faq.question}
                <Plus
                  className="size-5 shrink-0 text-teal-700 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton label="Escríbenos por WhatsApp" source="faq" />
        </div>
      </Container>
    </section>
  );
}
