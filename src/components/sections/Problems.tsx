import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const problems = [
  {
    number: "01",
    title: "No tener página web",
    description:
      "El paciente busca el consultorio y encuentra poca información o resultados de terceros.",
  },
  {
    number: "02",
    title: "Depender solamente de redes sociales",
    description:
      "Instagram o Facebook sirven para contenido, pero no sustituyen una presencia web propia y estructurada.",
  },
  {
    number: "03",
    title: "Información difícil de encontrar",
    description:
      "Servicios, ubicación, horarios y formas de contacto deberían estar disponibles claramente.",
  },
  {
    number: "04",
    title: "Mala experiencia en celular",
    description:
      "Gran parte de las búsquedas locales ocurren desde dispositivos móviles.",
  },
];

export function Problems() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading title="Tus pacientes buscan información antes de contactarte" />

        <div className="mt-12 divide-y divide-line border-t border-b border-line">
          {problems.map(({ number, title, description }) => (
            <div key={number} className="flex gap-6 py-6 sm:gap-10">
              <span className="font-display text-2xl text-ink-600">{number}</span>
              <div className="max-w-md">
                <h3 className="font-display text-lg font-semibold text-ink-950">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
