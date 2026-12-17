import React from "react";
import { siteConfig } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * WhatsAppFloat - Bouton rond flottant en bas à gauche de l'écran (RTL)
 */
export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا مباشرة عبر واتساب"
      className="wa-pulse fixed bottom-24 left-4 md:bottom-6 md:left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-ink transition-transform hover:scale-105 active:scale-95 border-2 border-paper cursor-pointer touch-manipulation"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
