import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  {
    number: "01",
    title: "Presencia profesional",
    description: "Un sitio que represente adecuadamente la calidad del consultorio.",
  },
  {
    number: "02",
    title: "Preparado para Google",
    description: "Estructura semántica, metadata y buenas prácticas técnicas de SEO.",
  },
  {
    number: "03",
    title: "Diseñado para celular",
    description: "Excelente experiencia desde dispositivos móviles.",
  },
  {
    number: "04",
    title: "Contacto sencillo",
    description:
      "WhatsApp y otras formas de contacto visibles para potenciales pacientes.",
  },
  {
    number: "05",
    title: "Página rápida",
    description: "Optimización de imágenes, fuentes, JavaScript y Core Web Vitals.",
  },
  {
    number: "06",
    title: "Tu espacio en internet",
    description:
      "Una presencia digital que no dependa exclusivamente de una red social.",
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="bg-canvas py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Beneficios"
          title="Una página web que trabaja para tu consultorio"
          description="Diseñada para generar confianza y facilitar el contacto, con buenas prácticas técnicas desde el primer día."
        />

        <div className="mt-12 grid gap-x-12 gap-y-0 sm:grid-cols-2">
          {benefits.map(({ number, title, description }) => (
            <div key={number} className="flex gap-5 border-t border-line py-6">
              <span className="font-display text-xl text-ink-600">{number}</span>
              <div>
                <h3 className="font-display text-base font-semibold text-ink-950">
                  {title}
                </h3>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink-700">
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
