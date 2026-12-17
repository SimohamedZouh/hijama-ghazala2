"use client";

import React, { useSyncExternalStore } from "react";
import { nextSunnahDates, type SunnahDate } from "@/lib/hijri";
import { homeContent } from "@/content/home";
import { hijamaDetails } from "@/content/services";
import { ButtonLink } from "@/components/ui/ButtonLink";

const emptySubscribe = () => () => {};

let cachedDates: SunnahDate[] | null = null;
function getClientDates(): SunnahDate[] {
  if (!cachedDates) {
    cachedDates = nextSunnahDates(new Date());
  }
  return cachedDates;
}

const SERVER_SNAPSHOT: SunnahDate[] | null = null;
function getServerSnapshot(): SunnahDate[] | null {
  return SERVER_SNAPSHOT;
}

export function SunnahDays() {
  const dates = useSyncExternalStore(emptySubscribe, getClientDates, getServerSnapshot);

  return (
    <div>
      <h3 className="mb-4 text-2xl md:text-3xl">{homeContent.sunnah.title}</h3>

      <ul className="divide-y divide-gold/40 border-y border-gold/40">
        {dates === null
          ? [0, 1, 2].map((i) => (
              <li key={i} className="flex items-baseline justify-between gap-4 py-4">
                <span className="font-display text-xl text-gold">{homeContent.sunnah.loading}</span>
                <span className="text-ink/50">{homeContent.sunnah.loading}</span>
              </li>
            ))
          : dates.map((item) => (
              <li key={item.iso} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <span className="font-display text-xl font-bold text-gold md:text-2xl">
                  {item.hijriLabel}
                </span>
                <span className="text-base text-ink/85">{item.gregorianLabel}</span>
              </li>
            ))}
      </ul>

      <p className="mt-4 text-sm text-ink/75">{hijamaDetails.sunnahNote}</p>

      <div className="mt-6">
        <ButtonLink href="/booking?service=%D8%A7%D9%84%D8%AD%D8%AC%D8%A7%D9%85%D8%A9" variant="primary">
          {homeContent.sunnah.cta}
        </ButtonLink>
      </div>
    </div>
  );
}
