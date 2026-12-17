import React from "react";
import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { hijamaPageContent } from "@/content/hijama";

export function HijamaContraindicationsSection() {
  const { contraindications } = hijamaPageContent;

  return (
    <Section id="contraindications" className="scroll-mt-24 border-b border-line bg-paper">
      <Container className="max-w-4xl">
        <div className="rounded-[8px] border border-caution bg-paper p-6 md:p-9">
          <div className="flex items-center gap-3">
            <AlertTriangle
              className="size-6 shrink-0 text-caution"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h2 className="text-2xl font-bold text-caution md:text-3xl">
              {contraindications.title}
            </h2>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {contraindications.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 border-b border-caution/20 pb-3 text-base text-ink"
              >
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-caution" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 font-medium text-caution">
            {contraindications.consultNote}
          </p>
          <p className="mt-3 border-t border-line pt-4 text-sm text-ink/80">
            {contraindications.disclaimer}
          </p>
        </div>
      </Container>
    </Section>
  );
}
