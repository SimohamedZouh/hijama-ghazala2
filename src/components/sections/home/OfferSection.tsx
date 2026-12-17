import React from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TopoLines } from "@/components/decor/TopoLines";
import { comprehensiveOffer } from "@/content/services";
import { homeContent } from "@/content/home";

export function OfferSection() {
  const { offer } = homeContent;

  return (
    <Section className="overflow-hidden bg-teal-deep text-paper">
      <TopoLines tone="cream" />

      <Container className="relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold text-paper md:text-4xl">
              {comprehensiveOffer.name}
            </h2>
            <p className="mt-2 font-display text-4xl font-bold text-gold md:text-5xl">
              {comprehensiveOffer.price}
            </p>
            <p className="mt-3 text-base text-paper/85">
              {comprehensiveOffer.savingLine}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {comprehensiveOffer.steps.map((step) => (
                <li
                  key={step.title}
                  className="flex items-center gap-2.5 text-base text-paper"
                >
                  <Check
                    className="size-5 shrink-0 text-gold"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{step.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <ButtonLink
              href={`/booking?service=${encodeURIComponent(comprehensiveOffer.name)}`}
              variant="whatsapp"
              className="w-full sm:w-auto"
            >
              {offer.cta}
            </ButtonLink>
            <ButtonLink
              href="/offers/comprehensive"
              variant="outline"
              className="w-full border-paper/40 text-paper hover:bg-paper/10 sm:w-auto"
            >
              {offer.title}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
