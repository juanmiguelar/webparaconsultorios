import { BadgeCheck, Gauge, Globe2, MessageCircle, Search, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Presencia profesional",
    description: "Un sitio que represente adecuadamente la calidad del consultorio.",
  },
  {
    icon: Search,
    title: "Preparado para Google",
    description:
      "Estructura semántica, metadata y buenas prácticas técnicas de SEO.",
  },
  {
    icon: Smartphone,
    title: "Diseñado para celular",
    description: "Excelente experiencia desde dispositivos móviles.",
  },
  {
    icon: MessageCircle,
    title: "Contacto sencillo",
    description:
      "WhatsApp y otras formas de contacto visibles para potenciales pacientes.",
  },
  {
    icon: Gauge,
    title: "Página rápida",
    description:
      "Optimización de imágenes, fuentes, JavaScript y Core Web Vitals.",
  },
  {
    icon: Globe2,
    title: "Tu espacio en internet",
    description:
      "Una presencia digital que no dependa exclusivamente de una red social.",
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Beneficios"
          title="Una página web que trabaja para tu consultorio"
          description="Diseñada para generar confianza y facilitar el contacto, con buenas prácticas técnicas desde el primer día."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 p-6 transition-colors hover:border-teal-200 hover:bg-teal-50/40"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-100">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-950">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
