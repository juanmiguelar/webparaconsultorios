import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { LinkedInIcon } from "@/components/ui/icons";

export function Founders() {
  return (
    <section id="nosotros" className="bg-surface py-20 sm:py-28">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-700">
          Nosotros
        </p>
        <p className="mt-4 max-w-2xl font-display text-2xl leading-snug text-ink-950 sm:text-3xl">
          {siteConfig.name} fue creado por Kenneth Sanabria Vargas y Juan Miguel Arias
          Mejías, dos profesionales en informática con experiencia trabajando en
          proyectos e industrias internacionales. Ahora aplicamos esa experiencia para
          ayudar a consultorios y profesionales de la salud en Costa Rica a construir
          una presencia digital profesional.
        </p>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
          {siteConfig.founders.map((founder) => (
            <div key={founder.linkedin}>
              <h3 className="font-display text-lg font-semibold text-ink-950">
                {founder.name}
              </h3>
              <p className="text-sm font-medium text-accent-700">{founder.role}</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-700">
                {founder.bio}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-900 underline underline-offset-2 hover:text-accent-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
                >
                  <LinkedInIcon className="size-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
                {founder.website ? (
                  <a
                    href={founder.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-900 underline underline-offset-2 hover:text-accent-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
                  >
                    Sitio web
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
