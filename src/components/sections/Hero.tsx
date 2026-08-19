import { Code2, Search, Smartphone, Cloud } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const trustIndicators = [
  { label: "Desarrollo profesional", icon: Code2 },
  { label: "Optimizado para móviles", icon: Smartphone },
  { label: "SEO técnico", icon: Search },
  { label: "Hosting moderno", icon: Cloud },
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-28">
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-10">
        <div className="fade-up">
          <p className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-800">
            Desarrollo web para consultorios en Costa Rica
          </p>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-navy-950 sm:text-5xl">
            Páginas web profesionales para consultorios en Costa Rica
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Ayudamos a profesionales de la salud a tener una presencia profesional en
            internet, mostrar sus servicios y facilitar que nuevos pacientes los
            encuentren y contacten.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <WhatsAppButton
              label="Cotizar mi página por WhatsApp"
              source="hero"
              size="lg"
            />
            <Button href="#como-funciona" variant="outline" size="lg">
              Ver cómo funciona
            </Button>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {trustIndicators.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-start gap-2">
                <Icon
                  className="mt-0.5 size-4 shrink-0 text-teal-700"
                  aria-hidden="true"
                />
                <span className="text-sm text-slate-600">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="fade-up lg:pl-4" style={{ animationDelay: "120ms" }}>
          <SiteMockup />
        </div>
      </Container>
    </section>
  );
}

function SiteMockup() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5"
    >
      <div className="flex items-center gap-1.5 border-b border-slate-100 px-4 py-3">
        <span className="size-2.5 rounded-full bg-slate-200" />
        <span className="size-2.5 rounded-full bg-slate-200" />
        <span className="size-2.5 rounded-full bg-slate-200" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-slate-100" />
      </div>

      <div className="space-y-5 p-5">
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 rounded-full bg-navy-900" />
          <div className="flex gap-2">
            <span className="h-3 w-10 rounded-full bg-slate-200" />
            <span className="h-3 w-10 rounded-full bg-slate-200" />
            <span className="h-3 w-10 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="rounded-xl bg-navy-950 p-5">
          <div className="h-3 w-3/4 rounded-full bg-white/80" />
          <div className="mt-2.5 h-2.5 w-1/2 rounded-full bg-white/40" />
          <div className="mt-4 h-8 w-36 rounded-full bg-teal-500" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {["Servicios", "Ubicación", "Horarios"].map((label) => (
            <div
              key={label}
              className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-center"
            >
              <div className="mx-auto size-6 rounded-md bg-teal-100" />
              <span className="mt-2 block text-[11px] font-medium text-slate-500">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="h-2.5 w-full rounded-full bg-slate-100" />
          <div className="h-2.5 w-5/6 rounded-full bg-slate-100" />
          <div className="h-2.5 w-2/3 rounded-full bg-slate-100" />
        </div>

        <div className="flex items-center justify-between rounded-xl border border-teal-100 bg-teal-50 p-3">
          <span className="text-xs font-semibold text-teal-800">
            Escríbenos por WhatsApp
          </span>
          <span className="flex size-8 items-center justify-center rounded-full bg-teal-600 text-white">
            +
          </span>
        </div>
      </div>
    </div>
  );
}
