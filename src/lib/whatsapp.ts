import { siteConfig } from "@/config/site";

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? siteConfig.whatsapp.message;
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
