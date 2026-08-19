import { Ghost, Share2, SearchX, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const problems = [
  {
    icon: Ghost,
    title: "No tener página web",
    description:
      "El paciente busca el consultorio y encuentra poca información o resultados de terceros.",
  },
  {
    icon: Share2,
    title: "Depender solamente de redes sociales",
    description:
      "Instagram o Facebook sirven para contenido, pero no sustituyen una presencia web propia y estructurada.",
  },
  {
    icon: SearchX,
    title: "Información difícil de encontrar",
    description:
      "Servicios, ubicación, horarios y formas de contacto deberían estar disponibles claramente.",
  },
  {
    icon: Smartphone,
    title: "Mala experiencia en celular",
    description:
      "Gran parte de las búsquedas locales ocurren desde dispositivos móviles.",
  },
];

export function Problems() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <SectionHeading title="Tus pacientes buscan información antes de contactarte" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {problems.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy-50">
                <Icon className="size-5 text-navy-800" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-navy-950">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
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
