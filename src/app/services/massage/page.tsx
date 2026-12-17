import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Pill } from "@/components/ui/Pill";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Text } from "@/components/ui/Text";
import { TopoLines } from "@/components/decor/TopoLines";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { massagePageContent } from "@/content/services-pages";
import { comprehensiveOffer } from "@/content/services";
import { siteConfig } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = massagePageContent.metadata;

export default function MassagePage() {
  const { hero, prices, details, features, offerBanner, stickyBar } = massagePageContent;

  return (
    <main className="pb-20 md:pb-0">
      {/* Hero avec photo en verre cannelé */}
      <Section className="overflow-hidden border-b border-line bg-paper py-12 md:py-18">
        <TopoLines tone="gold" />
        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-bold text-teal md:text-5xl">{hero.title}</h1>
              <p className="mt-4 max-w-2xl text-lg text-ink/85">{hero.summary}</p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {hero.pills.map((pill, idx) => (
                  <Pill
                    key={pill}
                    variant={idx === 0 ? "gold" : "teal"}
                    className="px-4 py-1.5 text-sm"
                  >
                    {pill}
                  </Pill>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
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
              <div className="arch relative aspect-[3/4] w-full overflow-hidden border border-line bg-paper-2">
                <Image
                  src="/images/salles/room-1.jpg"
                  alt="غرفة التدليك العلاجي في مركز أبو أويس بأوريكة"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="fluted pointer-events-none absolute inset-y-0 start-0 w-1/2"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* المدد والأسعار — menu d'apothicaire à pointillés dorés */}
      <Section className="border-b border-line bg-paper-2/50">
        <Container className="max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">{prices.title}</h2>
          <dl className="divide-y divide-gold/40 border-y border-gold/40">
            {prices.items.map((item) => (
              <div key={item.duration} className="flex flex-wrap items-baseline gap-2 py-5">
                <dt className="font-display text-xl font-bold text-teal md:text-2xl">
                  {item.duration}
                </dt>
                <span className="leader" aria-hidden="true" />
                <dd className="font-display text-lg font-bold text-gold md:text-xl">
                  <Text>{item.price}</Text>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* أنواع التدليك، الزيوت، ولمن يناسب (placeholders visibles) */}
      <Section className="border-b border-line bg-paper">
        <Container className="max-w-4xl">
          <dl className="divide-y divide-gold/40 border-y border-gold/40">
            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline">
              <dt className="font-display text-xl font-bold text-teal sm:col-span-4">
                {details.typesTitle}
              </dt>
              <dd className="text-base text-ink/90 sm:col-span-8">
                <Text>{details.typesText}</Text>
              </dd>
            </div>
            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline">
              <dt className="font-display text-xl font-bold text-teal sm:col-span-4">
                {details.oilsTitle}
              </dt>
              <dd className="text-base text-ink/90 sm:col-span-8">
                <Text>{details.oilsText}</Text>
              </dd>
            </div>
            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline">
              <dt className="font-display text-xl font-bold text-teal sm:col-span-4">
                {details.suitableTitle}
              </dt>
              <dd className="text-base text-ink/90 sm:col-span-8">
                <Text>{details.suitableText}</Text>
              </dd>
            </div>
          </dl>
        </Container>
      </Section>

      {/* ما يميز التدليك عندنا */}
      <Section className="border-b border-line bg-paper-2/50">
        <Container className="max-w-4xl">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">{features.title}</h2>
          <ul className="divide-y divide-gold/40 border-y border-gold/40">
            {features.items.map((item) => (
              <li key={item} className="py-4 text-base text-ink/90">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-[8px] border border-gold/50 bg-paper px-5 py-4 text-center text-[15px] text-ink/85">
            {siteConfig.disclaimer}
          </div>
        </Container>
      </Section>

      {/* Lien vers l'offre complète */}
      <Section className="overflow-hidden bg-teal-deep text-paper">
        <TopoLines tone="cream" />
        <Container className="relative z-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <Pill variant="gold" className="mb-3 border-gold/60 bg-gold/15 text-paper">
                {offerBanner.badge}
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
                {offerBanner.bookCta}
              </ButtonLink>
              <ButtonLink
                href="/offers/comprehensive"
                variant="outline"
                className="border-paper/40 text-paper hover:bg-paper/10"
              >
                {offerBanner.detailsCta}
              </ButtonLink>
            </div>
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
