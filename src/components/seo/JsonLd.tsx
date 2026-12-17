import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Injecte un bloc JSON-LD proprement échappé pour le SEO local.
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
