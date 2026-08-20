import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const steps = [
  {
    number: "01",
    title: "Conversamos",
    description: "El profesional escribe por WhatsApp y explica qué necesita.",
  },
  {
    number: "02",
    title: "Recopilamos la información",
    description:
      "Servicios, fotografías, ubicación, contacto, información profesional, etc.",
  },
  {
    number: "03",
    title: "Diseñamos y desarrollamos",
    description: "Creamos una página rápida, profesional y adaptada a celulares.",
  },
  {
    number: "04",
    title: "Publicamos",
    description:
      "Dejamos el sitio disponible en internet y preparado técnicamente para buscadores.",
  },
];

export function Process() {
  return (
    <section id="como-funciona" className="bg-ink-950 py-20 sm:py-28">
      <Container>
        <SectionHeading
          tone="light"
          eyebrow="Cómo funciona"
          title="Un proceso simple, de inicio a fin"
          description="Sin formularios largos ni procesos complicados. Todo comienza con una conversación por WhatsApp."
        />

        <div className="mt-12 divide-y divide-line-dark border-t border-b border-line-dark sm:grid sm:grid-cols-2 sm:divide-y-0 sm:gap-x-12">
          {steps.map(({ number, title, description }, index) => (
            <div
              key={number}
              className={`flex gap-6 py-6 ${index < 2 ? "sm:border-b sm:border-line-dark" : ""}`}
            >
              <span className="font-display text-2xl text-accent-300">{number}</span>
              <div className="max-w-sm">
                <h3 className="font-display text-lg font-semibold text-canvas">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-line">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <WhatsAppButton
            label="Quiero cotizar mi página"
            source="process"
            size="lg"
          />
        </div>
      </Container>
    </section>
  );
}
