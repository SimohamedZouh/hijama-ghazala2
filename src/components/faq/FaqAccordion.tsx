"use client";

import React, { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { faqs, faqGroups } from "@/content/faq";
import { faqPageContent } from "@/content/faq-contact";
import { Text } from "@/components/ui/Text";

/**
 * Barre de recherche + accordéon groupé en 4 thèmes à titres dorés et filets dorés (sans cartes).
 */
export function FaqAccordion() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredGroups = faqGroups
    .map((group) => ({
      ...group,
      items: faqs.filter(
        (item) =>
          item.group === group.id &&
          (!q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q))
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div>
      {/* Barre de recherche */}
      <div className="mb-10">
        <label htmlFor="faq-search" className="sr-only">
          {faqPageContent.search.label}
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-gold"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={faqPageContent.search.placeholder}
            className="w-full rounded-[8px] border border-line bg-paper py-3.5 pe-4 ps-12 text-base text-ink placeholder:text-ink/45 focus:border-teal focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/30"
          />
        </div>
      </div>

      {filteredGroups.length === 0 ? (
        <p className="border-y border-gold/40 py-8 text-center text-ink/75">
          {faqPageContent.search.empty}
        </p>
      ) : (
        <div className="space-y-12">
          {filteredGroups.map((group) => (
            <section key={group.id}>
              <h2 className="mb-4 font-display text-2xl font-bold text-gold md:text-3xl">
                {group.title}
              </h2>
              <div className="border-t border-gold/40">
                {group.items.map((faq) => (
                  <details
                    key={faq.q}
                    className="group border-b border-gold/40 py-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-teal md:text-xl [&::-webkit-details-marker]:hidden">
                      <span>{faq.q}</span>
                      <ChevronDown
                        className="size-5 shrink-0 text-gold transition-transform group-open:rotate-180"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 text-base text-ink/85">
                      <Text>{faq.a}</Text>
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
