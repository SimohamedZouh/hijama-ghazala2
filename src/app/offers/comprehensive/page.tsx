import React from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Pill } from "@/components/ui/Pill";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Text } from "@/components/ui/Text";
import { TopoLines } from "@/components/decor/TopoLines";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { comprehensivePageContent } from "@/content/services-pages";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = comprehensivePageContent.metadata;

export default function ComprehensiveOfferPage() {
  const { hero, steps, whyBetter, contraindicationsNote, stickyBar } =
    comprehensivePageContent;

  return (
    <main className="pb-20 md:pb-0">
      {/* Hero teal profond + lignes topo crème + grand 150 درهم doré */}
      <Section className="overflow-hidden border-b border-teal/40 bg-teal-deep py-14 text-paper md:py-22">
        <TopoLines tone="cream" />
        <Container className="relative z-10 max-w-3xl text-center">
          <Pill variant="gold" className="mb-4 border-gold/60 bg-gold/15 text-paper">
            {hero.badge}
          </Pill>
          <h1 className="text-4xl font-bold text-paper md:text-5xl">{hero.title}</h1>
          <p className="mt-4 font-display text-5xl font-bold text-gold md:text-6xl">
            {hero.price}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-paper/90">
            {hero.subtitlePrefix}{" "}
            <Text className="[&_.tbc]:border-gold/70 [&_.tbc]:bg-gold/15 [&_.tbc]:text-paper">
              {hero.totalDuration}
            </Text>
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={hero.bookingHref} variant="whatsapp">
              {hero.bookCta}
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(hero.whatsappMessage)}
              variant="outline"
              className="border-paper/40 text-paper hover:bg-paper/10"
              external
            >
              <WhatsAppIcon className="size-5" />
              {hero.whatsappCta}
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* Parcours de 4 étapes avec durée */}
      <Section className="border-b border-line bg-paper">
        <Container className="max-w-4xl">
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">{steps.title}</h2>
          <ol className="relative space-y-8 border-s border-gold/40 ps-7">
            {steps.items.map((step, idx) => (
              <li key={step.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -start-[43px] top-0 flex size-8 items-center justify-center rounded-full border border-gold bg-paper font-display text-base font-bold text-gold"
                >
                  {idx + 1}
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-teal md:text-2xl">{step.title}</h3>
                  <span className="font-display text-base font-bold text-gold">
                    <Text>{step.duration}</Text>
                  </span>
                </div>
                <p className="mt-1.5 text-ink/85">{step.desc}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-[8px] border border-line bg-paper-2 p-6">
            <h3 className="text-xl font-bold text-teal">{steps.explanationTitle}</h3>
            <p className="mt-2 text-base text-ink/90">
              <Text>{steps.explanationText}</Text>
            </p>
          </div>
        </Container>
      </Section>

      {/* لماذا هي أوفر؟ */}
      <Section className="border-b border-line bg-paper-2/50">
        <Container className="max-w-4xl">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">{whyBetter.title}</h2>
          <p className="mb-8 text-lg text-ink/85">{whyBetter.text}</p>

          <dl className="divide-y divide-gold/40 border-y border-gold/40">
            {whyBetter.rows.map((row) => (
              <div
                key={row.label}
                className={`flex flex-wrap items-baseline gap-2 py-4 ${"highlight" in row && row.highlight ? "bg-paper px-3" : ""
                  }`}
              >
                <dt
                  className={`font-display text-lg md:text-xl ${"highlight" in row && row.highlight
                      ? "font-bold text-teal"
                      : "text-ink/90"
                    }`}
                >
                  {row.label}
                </dt>
                <span className="leader" aria-hidden="true" />
                <dd
                  className={`font-display text-lg font-bold md:text-xl ${"highlight" in row && row.highlight ? "text-gold text-2xl" : "text-ink"
                    }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* Lien contre-indications + avertissement */}
      <Section className="bg-paper">
        <Container className="max-w-4xl">
          <div className="rounded-[8px] border border-caution bg-paper p-6 md:p-8">
            <div className="flex items-center gap-3">
              <AlertTriangle
                className="size-6 shrink-0 text-caution"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h2 className="text-2xl font-bold text-caution">
                {contraindicationsNote.title}
              </h2>
            </div>
            <p className="mt-3 text-base text-ink/90">{contraindicationsNote.text}</p>
            <div className="mt-4">
              <Link
                href={contraindicationsNote.href}
                className="font-medium text-teal underline decoration-gold underline-offset-4 hover:text-teal-deep"
              >
                {contraindicationsNote.linkText}
              </Link>
            </div>
            <p className="mt-5 border-t border-line pt-4 text-sm text-ink/80">
              {contraindicationsNote.disclaimer}
            </p>
          </div>
        </Container>
      </Section>

      <MobileStickyBar
        price={stickyBar.price}
        bookingUrl={stickyBar.bookingHref}
        buttonText={stickyBar.buttonText}
      />
    </main>
  );
}
