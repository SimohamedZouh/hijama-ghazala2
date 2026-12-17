import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Pill } from "@/components/ui/Pill";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Text } from "@/components/ui/Text";
import { GeometricOrnament } from "@/components/decor/GeometricOrnament";
import { RuqyaArchIllustration } from "@/components/decor/RuqyaArchIllustration";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { ruqyaPageContent } from "@/content/services-pages";
import { siteConfig } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = ruqyaPageContent.metadata;

export default function RuqyaPage() {
  const { hero, steps, cases, practical, commitments, ctaBlock } = ruqyaPageContent;

  return (
    <main className="pb-20 md:pb-0">
      {/* Hero sobre, plus d'espace, ornement géométrique discret, aucune photo de personnes */}
      <Section className="overflow-hidden border-b border-line bg-paper py-14 md:py-22">
        <GeometricOrnament />
        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-bold text-teal md:text-5xl">{hero.title}</h1>
              <p className="mt-5 max-w-2xl text-lg text-ink/85 md:text-xl">
                {hero.summary}
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {hero.pills.map((pill) => (
                  <Pill key={pill} variant="teal" className="px-4 py-1.5 text-sm">
                    {pill}
                  </Pill>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={hero.bookingHref} variant="primary">
                  {hero.bookCta}
                </ButtonLink>
                <ButtonLink
                  href={whatsappLink(hero.whatsappMessage)}
                  variant="whatsapp"
                  external
                >
                  <WhatsAppIcon className="size-5" />
                  {hero.whatsappCta}
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="arch relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden border border-line bg-paper-2">
                <RuqyaArchIllustration className="h-full w-full" />
                <div
                  aria-hidden="true"
                  className="fluted pointer-events-none absolute inset-y-0 start-0 w-1/2"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* مراحل العلاج (3 étapes) + الحالات */}
      <Section className="border-b border-line bg-paper-2/40 py-16 md:py-24">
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
                <h3 className="text-xl font-bold text-teal md:text-2xl">{step.title}</h3>
                <p className="mt-1.5 text-ink/85">{step.desc}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-[8px] border border-gold/50 bg-paper p-6 md:p-8">
            <h2 className="text-2xl font-bold text-teal">{cases.title}</h2>
            <p className="mt-2 text-lg text-ink/90">{cases.text}</p>
          </div>
        </Container>
      </Section>

      {/* تفاصيل عملية (مدة الجلسة الأولى، البرنامج العلاجي، الثمن) */}
      <Section className="border-b border-line bg-paper py-16 md:py-20">
        <Container className="max-w-4xl">
          <dl className="divide-y divide-gold/40 border-y border-gold/40">
            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline">
              <dt className="font-display text-xl font-bold text-teal sm:col-span-4">
                {practical.firstSessionTitle}
              </dt>
              <dd className="text-base text-ink/90 sm:col-span-8">
                <Text>{practical.firstSessionText}</Text>
              </dd>
            </div>

            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline">
              <dt className="font-display text-xl font-bold text-teal sm:col-span-4">
                {practical.programTitle}
              </dt>
              <dd className="text-base text-ink/90 sm:col-span-8">
                <Text>{practical.programText}</Text>
              </dd>
            </div>

            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline">
              <dt className="font-display text-xl font-bold text-teal sm:col-span-4">
                {practical.priceTitle}
              </dt>
              <dd className="font-display text-lg font-bold text-gold sm:col-span-8">
                {practical.priceText}
              </dd>
            </div>
          </dl>
        </Container>
      </Section>

      {/* التزاماتنا + CTA final */}
      <Section className="bg-paper-2/40 py-16 md:py-24">
        <Container className="max-w-4xl">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">{commitments.title}</h2>
          <ul className="divide-y divide-gold/40 border-y border-gold/40">
            {commitments.items.map((item) => (
              <li key={item} className="py-4 text-base text-ink/90">
                <Text>{item}</Text>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-[8px] border border-line bg-paper p-8 text-center">
            <h2 className="text-2xl font-bold text-teal md:text-3xl">{ctaBlock.title}</h2>
            <p className="mt-2 text-ink/80">{ctaBlock.subtitle}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink href={hero.bookingHref} variant="primary">
                {hero.bookCta}
              </ButtonLink>
              <ButtonLink
                href={whatsappLink(hero.whatsappMessage)}
                variant="whatsapp"
                external
              >
                <WhatsAppIcon className="size-5" />
                {hero.whatsappCta}
              </ButtonLink>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-ink/75">{siteConfig.disclaimer}</p>
        </Container>
      </Section>

      <MobileStickyBar
        price={hero.stickyPrice}
        bookingUrl={hero.bookingHref}
        buttonText={hero.bookCta}
      />
    </main>
  );
}
