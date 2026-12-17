import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { homeContent } from "@/content/home";

export function FirstVisitSection() {
  const { firstVisit } = homeContent;

  return (
    <Section className="border-b border-line bg-paper-2/50">
      <Container>
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-bold md:text-4xl">{firstVisit.title}</h2>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 6 étapes verticales reliées par un fil doré (colonne droite) */}
          <ol className="relative space-y-8 border-s border-gold/40 ps-7 lg:col-span-7">
            {firstVisit.steps.map((step) => (
              <li key={step.num} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -start-[43px] top-0 flex size-8 items-center justify-center rounded-full border border-gold bg-paper font-display text-base font-bold text-gold"
                >
                  {step.num}
                </span>
                <h3 className="text-xl font-bold text-teal md:text-2xl">{step.title}</h3>
                <p className="mt-1.5 text-ink/85">
                  <Text>{step.desc}</Text>
                </p>
              </li>
            ))}
          </ol>

          {/* Grande photo en arche avec verre cannelé sur la moitié (colonne gauche, desktop) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="arch relative aspect-[3/4] w-full overflow-hidden border border-line bg-paper-2">
              <Image
                src="/images/salles/room-1.jpg"
                alt="غرفة العلاج المجهزة في مركز أبو أويس بأوريكة"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              {/* Verre cannelé sur la moitié gauche */}
              <div
                aria-hidden="true"
                className="fluted pointer-events-none absolute inset-y-0 start-0 w-1/2"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
