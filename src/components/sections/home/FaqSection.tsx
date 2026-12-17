import React from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Text } from "@/components/ui/Text";
import { faqs } from "@/content/faq";
import { homeContent } from "@/content/home";

export function FaqSection() {
  const homeFaqs = faqs.filter((item) => item.home);

  return (
    <Section className="border-b border-line bg-paper">
      <Container className="max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-bold md:text-4xl">{homeContent.faq.title}</h2>
          <ButtonLink href="/faq" variant="outline">
            {homeContent.faq.allLink}
          </ButtonLink>
        </div>

        <div className="border-t border-gold/40">
          {homeFaqs.map((item) => (
            <details
              key={item.q}
              className="group border-b border-gold/40 py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-teal md:text-xl [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown
                  className="size-5 shrink-0 text-gold transition-transform group-open:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-base text-ink/85">
                <Text>{item.a}</Text>
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
