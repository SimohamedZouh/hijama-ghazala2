import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Pill } from "@/components/ui/Pill";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Text } from "@/components/ui/Text";
import { SunnahDays } from "@/components/home/SunnahDays";
import { TopoLines } from "@/components/decor/TopoLines";
import { hijamaPageContent } from "@/content/hijama";
import { comprehensiveOffer } from "@/content/services";

export function HijamaPracticalSection() {
  const { sessions, bring, sunnah, offerCard } = hijamaPageContent;

  return (
    <>
      {/* Séances recommandées + ماذا تحضر معك + Jours sunna */}
      <Section className="border-b border-line bg-paper-2/50">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-6">
              <div>
                <h2 className="mb-5 text-2xl font-bold md:text-3xl">{sessions.title}</h2>
                <dl className="divide-y divide-gold/40 border-y border-gold/40">
                  <div className="py-4">
                    <dt className="font-display text-lg font-bold text-teal">
                      {sessions.therapeuticLabel}
                    </dt>
                    <dd className="mt-1 text-base text-ink/90">
                      <span className="font-bold text-gold">{sessions.therapeuticValue}</span>
                      {" — "}
                      <Text>{sessions.therapeuticInterval}</Text>
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="font-display text-lg font-bold text-teal">
                      {sessions.preventiveLabel}
                    </dt>
                    <dd className="mt-1 text-base font-bold text-gold">
                      {sessions.preventiveValue}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold md:text-3xl">{bring.title}</h2>
                <div className="rounded-[8px] border border-line bg-paper p-5 text-base text-ink/90">
                  <Text>{bring.text}</Text>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SunnahDays />
              <p className="mt-4 text-sm text-ink/80">
                <Text>{sunnah.crowdNote}</Text>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Carte offre complète */}
      <Section className="overflow-hidden bg-teal-deep text-paper">
        <TopoLines tone="cream" />
        <Container className="relative z-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <Pill variant="gold" className="mb-3 border-gold/60 bg-gold/15 text-paper">
                {offerCard.badge}
              </Pill>
              <h2 className="text-3xl font-bold text-paper">
                {comprehensiveOffer.name} —{" "}
                <span className="text-gold">{comprehensiveOffer.price}</span>
              </h2>
              <p className="mt-2 text-base text-paper/85">{comprehensiveOffer.summary}</p>
              <p className="mt-1 text-sm text-paper/75">{comprehensiveOffer.savingLine}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <ButtonLink
                href={`/booking?service=${encodeURIComponent(comprehensiveOffer.name)}`}
                variant="whatsapp"
              >
                {offerCard.bookCta}
              </ButtonLink>
              <ButtonLink
                href="/offers/comprehensive"
                variant="outline"
                className="border-paper/40 text-paper hover:bg-paper/10"
              >
                {offerCard.detailsCta}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
