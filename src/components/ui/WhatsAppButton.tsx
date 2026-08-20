"use client";

import { getWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent, type WhatsAppClickSource } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";

type WhatsAppButtonProps = {
  label: string;
  source: WhatsAppClickSource;
  message?: string;
  showIcon?: boolean;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "md" | "lg";
  className?: string;
};

export function WhatsAppButton({
  label,
  source,
  message,
  showIcon = true,
  variant,
  size,
  className,
}: WhatsAppButtonProps) {
  return (
    <Button
      href={getWhatsAppUrl(message)}
      variant={variant}
      size={size}
      className={className}
      onClick={() => trackEvent("whatsapp_click", { source })}
      aria-label={label}
    >
      {showIcon ? <WhatsAppIcon className="size-4" aria-hidden="true" /> : null}
      {label}
    </Button>
  );
}
