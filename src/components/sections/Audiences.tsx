import Link from "next/link";
import {
  Activity,
  Apple,
  Brain,
  Building2,
  MoreHorizontal,
  Smile,
  Stethoscope,
} from "lucide-react";
import { seoPages } from "@/config/seo-pages";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const audiences = [
  { icon: Smile, label: "Odontología", href: seoPages.dentistas.path },
  { icon: Brain, label: "Psicología", href: seoPages.psicologos.path },
  { icon: Stethoscope, label: "Medicina", href: seoPages.consultorios.path },
  { icon: Activity, label: "Fisioterapia", href: seoPages.fisioterapeutas.path },
  { icon: Apple, label: "Nutrición", href: seoPages.nutricionistas.path },
  { icon: Stethoscope, label: "Especialistas", href: seoPages.consultorios.path },
  { icon: Building2, label: "Clínicas pequeñas", href: seoPages.consultorios.path },
  { icon: MoreHorizontal, label: "Otros consultorios", href: seoPages.consultorios.path },
];

export function Audiences() {
  return (
    <section id="para-quien" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Para quién es"
          title="Hecho para profesionales de la salud"
          description="Adaptamos el contenido y la estructura del sitio a la forma en que cada especialidad presenta su trabajo."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {audiences.map(({ icon: Icon, label, href }) => (
            <Link
              key={label}
              href={href}
              className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 px-4 py-8 text-center transition-colors hover:border-teal-200 hover:bg-teal-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-navy-50">
                <Icon className="size-5 text-navy-800" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-navy-950">{label}</span>
            </Link>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500">
          WebParaConsultorios es una empresa de tecnología. No brindamos asesoría médica
          ni formamos parte del equipo clínico de los consultorios con los que
          trabajamos.
        </p>
      </Container>
    </section>
  );
}
