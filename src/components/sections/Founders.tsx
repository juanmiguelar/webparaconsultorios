import { Globe } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkedInIcon } from "@/components/ui/icons";

export function Founders() {
  return (
    <section id="nosotros" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Nosotros"
          title="Tecnología con experiencia profesional detrás"
          description={`${siteConfig.name} fue creado por Kenneth Sanabria Vargas y Juan Miguel Arias Mejías, dos profesionales en informática con experiencia trabajando en proyectos e industrias internacionales. Ahora aplicamos esa experiencia para ayudar a consultorios y profesionales de la salud en Costa Rica a construir una presencia digital profesional.`}
        />

        <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
          {siteConfig.founders.map((founder) => (
            <div
              key={founder.linkedin}
              className="rounded-2xl border border-slate-200 p-6 text-center"
            >
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-navy-900 font-display text-xl font-bold text-white">
                {founder.name
                  .split(" ")
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join("")}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-950">
                {founder.name}
              </h3>
              <p className="text-sm font-medium text-teal-700">{founder.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {founder.bio}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600"
                >
                  <LinkedInIcon className="size-4" aria-hidden="true" />
                  Ver LinkedIn
                </a>
                {founder.website ? (
                  <a
                    href={founder.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600"
                  >
                    <Globe className="size-4" aria-hidden="true" />
                    Ver sitio web
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
