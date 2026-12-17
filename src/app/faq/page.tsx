import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TopoLines } from "@/components/decor/TopoLines";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageContent } from "@/content/faq-contact";
import { siteConfig } from "@/content/site";
import { faqPageJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = faqPageContent.metadata;

export default function FaqPage() {
  const { hero, notFoundCard } = faqPageContent;

  return (
    <main>
      <JsonLd data={faqPageJsonLd()} />
      <Section className="overflow-hidden border-b border-line bg-paper-2 py-12 md:py-16">
        <TopoLines tone="gold" className="opacity-60" />
        <Container className="relative z-10 max-w-3xl text-center">
          <h1 className="text-3xl font-bold text-teal md:text-5xl">{hero.title}</h1>
          <p className="mt-4 text-lg text-ink/80">{hero.subtitle}</p>
        </Container>
      </Section>

      <Section className="bg-paper">
        <Container className="max-w-3xl">
          <FaqAccordion />

          {/* Carte finale « لم تجد جوابك؟ » + WhatsApp */}
          <div className="mt-14 rounded-[8px] border border-line bg-paper-2 p-7 text-center md:p-10">
            <h2 className="text-2xl font-bold text-teal md:text-3xl">
              {notFoundCard.title}
            </h2>
            <p className="mt-2 text-base text-ink/80">{notFoundCard.subtitle}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink
                href={whatsappLink(notFoundCard.whatsappMessage)}
                variant="whatsapp"
                external
              >
                <WhatsAppIcon className="size-5" />
                {notFoundCard.whatsappCta}
              </ButtonLink>
              <ButtonLink href="/booking" variant="outline">
                {notFoundCard.bookingCta}
              </ButtonLink>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-ink/75">{siteConfig.disclaimer}</p>
        </Container>
      </Section>
    </main>
  );
}
