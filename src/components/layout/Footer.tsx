import Link from "next/link";
import { siteConfig } from "@/config/site";
import { seoPages, specialtyPages } from "@/config/seo-pages";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { capitalize } from "@/lib/text";
import { Container } from "@/components/ui/Container";
import { LinkedInIcon } from "@/components/ui/icons";

const companyLinks = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "FAQ", href: "/#faq" },
];

const legalLinks = [
  { label: "Política de privacidad", href: "/politica-privacidad" },
  { label: "Términos de uso", href: "/terminos" },
];

const serviceLinks = [
  { label: "Páginas web para consultorios", href: seoPages.consultorios.path },
  ...specialtyPages.map((page) => ({
    label: capitalize(page.primaryTopic),
    href: page.path,
  })),
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-display text-lg font-semibold text-ink-950">
              {siteConfig.name}
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-700">
              Páginas web para consultorios y profesionales de la salud en Costa
              Rica.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950">Servicios</h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-700 transition-colors hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950">Empresa</h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-700 transition-colors hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-700 transition-colors hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 rounded-sm"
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
                    className="inline-flex items-center gap-1.5 text-sm text-ink-700 transition-colors hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 rounded-sm"
                  >
                    <LinkedInIcon className="size-3.5" aria-hidden="true" />
                    LinkedIn de {founder.name.split(" ")[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-700 transition-colors hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-ink-700 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}
          </p>
          <p>Desarrollado en Costa Rica.</p>
        </div>
      </Container>
    </footer>
  );
}
