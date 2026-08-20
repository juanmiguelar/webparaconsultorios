"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Container } from "@/components/ui/Container";
import { MenuIcon, CloseIcon } from "@/components/ui/icons";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <Link
          href="/#inicio"
          className="flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
          onClick={() => setIsMenuOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center bg-ink-900 text-sm font-semibold text-canvas"
          >
            W+
          </span>
          <span className="font-display text-lg font-semibold text-ink-950">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 lg:flex"
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 focus-visible:rounded-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton label="Cotizar por WhatsApp" source="header" size="md" />
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center text-ink-900 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 lg:hidden"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <CloseIcon className="size-6" aria-hidden="true" />
          ) : (
            <MenuIcon className="size-6" aria-hidden="true" />
          )}
        </button>
      </Container>

      <div
        id="mobile-nav"
        className={`lg:hidden ${isMenuOpen ? "block" : "hidden"} border-t border-line bg-canvas`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="px-3 py-3 text-base font-medium text-ink-800 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 px-3">
            <WhatsAppButton
              label="Cotizar por WhatsApp"
              source="header"
              className="w-full"
            />
          </div>
        </Container>
      </div>
    </header>
  );
}
