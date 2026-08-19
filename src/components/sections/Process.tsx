import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const steps = [
  {
    number: "1",
    title: "Conversamos",
    description: "El profesional escribe por WhatsApp y explica qué necesita.",
  },
  {
    number: "2",
    title: "Recopilamos la información",
    description:
      "Servicios, fotografías, ubicación, contacto, información profesional, etc.",
  },
  {
    number: "3",
    title: "Diseñamos y desarrollamos",
    description: "Creamos una página rápida, profesional y adaptada a celulares.",
  },
  {
    number: "4",
    title: "Publicamos",
    description:
      "Dejamos el sitio disponible en internet y preparado técnicamente para buscadores.",
  },
];

export function Process() {
  return (
    <section id="como-funciona" className="bg-navy-950 py-20 sm:py-28">
      <Container>
        <SectionHeading
          tone="light"
          eyebrow="Cómo funciona"
          title="Un proceso simple, de inicio a fin"
          description="Sin formularios largos ni procesos complicados. Todo comienza con una conversación por WhatsApp."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, title, description }) => (
            <div
              key={number}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-teal-600 font-display text-base font-bold text-white">
                {number}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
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
