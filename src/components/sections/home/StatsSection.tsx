import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";

export function StatsSection() {
  return (
    <Section className="border-b border-line bg-paper py-10 md:py-14">
      <Container>
        <dl className="grid grid-cols-2 divide-y divide-gold/30 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
          {homeContent.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center px-4 py-5 text-center">
              <dt className="order-2 mt-2 text-sm text-ink/80 md:text-base">{stat.label}</dt>
              <dd
                dir="ltr"
                className="order-1 font-display text-4xl font-bold tabular-nums text-gold md:text-5xl"
              >
                {stat.number}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
