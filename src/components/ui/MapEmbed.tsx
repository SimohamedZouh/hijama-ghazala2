"use client";

import React, { useState } from "react";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/content/site";

interface MapEmbedProps {
  showLabel: string;
  openMapsLabel: string;
}

/**
 * Carte Google Maps chargée uniquement au clic pour ne pas alourdir la page.
 */
export function MapEmbed({ showLabel, openMapsLabel }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  const query = encodeURIComponent(
    `${siteConfig.name} ${siteConfig.location.address}`
  );
  const embedSrc = `https://www.google.com/maps?q=${query}&output=embed`;

  if (loaded) {
    return (
      <div className="overflow-hidden rounded-[8px] border border-line bg-paper-2">
        <iframe
          title={siteConfig.name}
          src={embedSrc}
          className="h-72 w-full md:h-80"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }

  return (
    <div className="flex h-72 flex-col items-center justify-center gap-4 rounded-[8px] border border-line bg-paper-2 p-6 text-center md:h-80">
      <div className="flex size-12 items-center justify-center rounded-full border border-gold/50 bg-paper text-teal">
        <MapPin className="size-6" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <p className="max-w-xs text-base font-medium text-ink">
        {siteConfig.location.address}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="cursor-pointer rounded-[8px] border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-deep"
        >
          {showLabel}
        </button>
        <a
          href={siteConfig.location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[8px] border border-gold px-5 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-gold/10"
        >
          {openMapsLabel}
        </a>
      </div>
    </div>
  );
}
