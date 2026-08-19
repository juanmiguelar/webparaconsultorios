import {
  CalendarClock,
  Camera,
  HelpCircle,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  { icon: Stethoscope, label: "Descripción del consultorio" },
  { icon: UserRound, label: "Perfil del profesional" },
  { icon: Stethoscope, label: "Especialidades y servicios" },
  { icon: Camera, label: "Fotografías" },
  { icon: MapPin, label: "Ubicación y Google Maps" },
  { icon: CalendarClock, label: "Horarios de atención" },
  { icon: HelpCircle, label: "Preguntas frecuentes" },
  { icon: MessageCircle, label: "Botón de WhatsApp" },
  { icon: Phone, label: "Teléfonos y contacto" },
  { icon: Share2, label: "Enlaces a redes sociales" },
];

export function Features() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Contenido"
            title="Todo lo que un paciente necesita encontrar"
            description="Organizamos la información de tu consultorio para que un potencial paciente pueda conocerte y decidir contactarte sin fricción."
          />

          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {items.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-navy-800 ring-1 ring-slate-200">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-slate-700">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <PageMockup />
      </Container>
    </section>
  );
}

function PageMockup() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5"
    >
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-full bg-navy-900 text-white">
          <UserRound className="size-6" aria-hidden="true" />
        </span>
        <div className="space-y-1.5">
          <div className="h-3 w-32 rounded-full bg-navy-900" />
          <div className="h-2.5 w-24 rounded-full bg-slate-200" />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <MapPin className="size-4 text-teal-700" aria-hidden="true" />
          <div className="mt-2 h-2 w-4/5 rounded-full bg-slate-200" />
          <div className="mt-1.5 h-2 w-3/5 rounded-full bg-slate-200" />
        </div>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <CalendarClock className="size-4 text-teal-700" aria-hidden="true" />
          <div className="mt-2 h-2 w-4/5 rounded-full bg-slate-200" />
          <div className="mt-1.5 h-2 w-3/5 rounded-full bg-slate-200" />
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-slate-100 p-3">
        <div className="h-2.5 w-1/3 rounded-full bg-slate-300" />
        <div className="mt-3 space-y-2">
          <div className="h-2 w-full rounded-full bg-slate-100" />
          <div className="h-2 w-11/12 rounded-full bg-slate-100" />
          <div className="h-2 w-2/3 rounded-full bg-slate-100" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-teal-600 p-3.5 text-white">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <MessageCircle className="size-4" aria-hidden="true" />
          Escribir por WhatsApp
        </span>
      </div>
    </div>
  );
}
