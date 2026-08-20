"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { CheckIcon, ShareIcon } from "@/components/ui/icons";

type ShareButtonProps = {
  title: string;
  text: string;
  url: string;
};

export function ShareButton({ title, text, url }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    trackEvent("share_click", { page_path: new URL(url).pathname });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        // User cancelled the share sheet — not an error.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; nothing else we can do without a big dependency.
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 border border-line px-3 py-1.5 text-sm font-medium text-ink-800 transition-colors hover:border-ink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-700"
    >
      {copied ? (
        <CheckIcon className="size-3.5 text-accent-700" aria-hidden="true" />
      ) : (
        <ShareIcon className="size-3.5" aria-hidden="true" />
      )}
      <span role="status" aria-live="polite">
        {copied ? "Enlace copiado" : "Compartir"}
      </span>
    </button>
  );
}
