import Link from "next/link";
import { siteConfig } from "@/config/site";
import { seoPages, specialtyPages } from "@/config/seo-pages";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { capitalize } from "@/lib/text";
import { Container } from "@/components/ui/Container";
import { LinkedInIcon } from "@/components/ui/icons";

const footerLinks = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Beneficios", href: "/#beneficios" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "FAQ", href: "/#faq" },
];

const serviceLinks = [
  { label: "Páginas web para consultorios", href: seoPages.consultorios.path },
  ...specialtyPages.map((page) => ({
    label: capitalize(page.primaryTopic),
    href: page.path,
  })),
  { label: "SEO para consultorios", href: seoPages.seo.path },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <Container className="py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-white"
              >
                W+
              </span>
              <span className="font-display text-lg font-bold text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Páginas web profesionales para consultorios y profesionales de la salud en
              Costa Rica.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Servicios
            </h3>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Navegación
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm"
                >
                  WhatsApp
                </a>
              </li>
              {siteConfig.founders.map((founder) => (
                <li key={founder.linkedin}>
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm"
                  >
                    <LinkedInIcon className="size-4" aria-hidden="true" />
                    LinkedIn de {founder.name.split(" ")[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}
          </p>
          <p>Desarrollado en Costa Rica.</p>
        </div>
      </Container>
    </footer>
  );
}
