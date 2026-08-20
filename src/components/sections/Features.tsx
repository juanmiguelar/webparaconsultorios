import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  "Descripción del consultorio",
  "Perfil del profesional",
  "Especialidades y servicios",
  "Fotografías",
  "Ubicación y Google Maps",
  "Horarios de atención",
  "Preguntas frecuentes",
  "Botón de WhatsApp",
  "Teléfonos y contacto",
  "Enlaces a redes sociales",
];

export function Features() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contenido"
          title="Todo lo que un paciente necesita encontrar"
          description="Organizamos la información de tu consultorio para que un potencial paciente pueda conocerte y decidir contactarte sin fricción."
        />

        <ul className="mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((label) => (
            <li key={label} className="text-sm text-ink-800">
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
