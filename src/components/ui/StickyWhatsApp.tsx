"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

/**
 * One fixed-position CTA, rendered as a full-width mobile bar (<sm) or a
 * floating pill (sm+), so there's a single conversion element instead of two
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
        className="border-t border-slate-200 bg-white/95 px-4 pt-3 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur-md sm:hidden"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom), 0.75rem)" }}
      >
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile_sticky" })}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-teal-600 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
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
          className="flex h-14 items-center gap-2 rounded-full bg-teal-600 px-4 text-white shadow-lg shadow-teal-900/20 transition-transform duration-150 hover:bg-teal-700 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600 motion-reduce:transition-none motion-reduce:hover:scale-100"
        >
          <MessageCircle className="size-6 shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold">Cotizar por WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
