import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { TopoLines } from "@/components/decor/TopoLines";
import { hijamaPageContent } from "@/content/hijama";

export function HijamaTypesSection() {
  const { types } = hijamaPageContent;

  return (
    <Section className="overflow-hidden border-b border-line bg-paper">
      <TopoLines tone="gold" className="opacity-50" />

      <Container className="relative z-10 max-w-4xl">
        <h2 className="mb-8 text-3xl font-bold md:text-4xl">{types.title}</h2>

        <dl className="divide-y divide-gold/40 border-y border-gold/40">
          {types.items.map((item) => (
            <div key={item.name} className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
              <dt className="font-display text-xl font-bold text-teal sm:col-span-4">
                {item.name}
              </dt>
              <dd className="text-base text-ink/85 sm:col-span-8">
                <Text>{item.desc}</Text>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 border-s-2 border-gold ps-4 font-medium text-teal">
          {types.note}
        </p>
      </Container>
    </Section>
  );
}
