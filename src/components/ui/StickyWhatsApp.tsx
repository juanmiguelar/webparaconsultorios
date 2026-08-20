"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * One fixed-position CTA, rendered as a full-width mobile bar (<sm) or a
 * compact tab (sm+), so there's a single conversion element instead of two
 * competing ones. Both variants hide together once the footer scrolls into
 * view, so neither ever covers it.
 */
export function StickyWhatsApp() {
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setNearFooter(entry.isIntersecting),
      { rootMargin: "0px" }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 motion-reduce:transition-none ${
        nearFooter ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className="border-t border-line bg-canvas px-4 pt-3 sm:hidden"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom), 0.75rem)" }}
      >
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile_sticky" })}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-accent-700 text-sm font-semibold text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-700"
        >
          <WhatsAppIcon className="size-4" aria-hidden="true" />
          Cotizar por WhatsApp
        </a>
      </div>

      <div className="hidden justify-end pr-6 pb-6 sm:flex">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}
          aria-label="Cotizar por WhatsApp"
          className="flex h-11 items-center gap-2 border border-ink-900 bg-ink-900 px-4 text-canvas transition-colors hover:bg-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-700"
        >
          <WhatsAppIcon className="size-4 shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold">Cotizar por WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
