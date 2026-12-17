import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { hijamaPageContent } from "@/content/hijama";

export function HijamaProcessSection() {
  const { process, feelings } = hijamaPageContent;

  return (
    <Section className="border-b border-line bg-paper-2/50">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          {/* 4 étapes verticales reliées par un fil doré */}
          <div className="lg:col-span-6">
            <h2 className="mb-8 text-3xl font-bold md:text-4xl">{process.title}</h2>
            <ol className="relative space-y-7 border-s border-gold/40 ps-7">
              {process.steps.map((step, idx) => (
                <li key={step.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -start-[43px] top-0 flex size-8 items-center justify-center rounded-full border border-gold bg-paper font-display text-base font-bold text-gold"
                  >
                    {idx + 1}
                  </span>
                  <h3 className="text-xl font-bold text-teal">{step.title}</h3>
                  <p className="mt-1.5 text-ink/85">
                    <Text>{step.desc}</Text>
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* « ماذا ستشعر به؟ » — 3 lignes à filets dorés */}
          <div className="lg:col-span-6">
            <h2 className="mb-8 text-3xl font-bold md:text-4xl">{feelings.title}</h2>
            <dl className="divide-y divide-gold/40 border-y border-gold/40">
              {feelings.items.map((item) => (
                <div key={item.label} className="py-5">
                  <dt className="font-display text-xl font-bold text-teal">{item.label}</dt>
                  <dd className="mt-1.5 text-base text-ink/85">
                    <Text>{item.desc}</Text>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}
