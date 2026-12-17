import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Pill } from "@/components/ui/Pill";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TopoLines } from "@/components/decor/TopoLines";
import { hijamaPageContent } from "@/content/hijama";
import { whatsappLink } from "@/lib/whatsapp";

export function HijamaHeroSection() {
  const { hero } = hijamaPageContent;

  return (
    <Section className="overflow-hidden border-b border-line bg-paper py-12 md:py-18">
      <TopoLines tone="gold" />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-bold text-teal md:text-5xl">{hero.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink/85">{hero.summary}</p>

            {/* 3 puces : 100 درهم / 30 دقيقة / قدوم مباشر بدون حجز */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {hero.pills.map((pill, idx) => (
                <Pill key={pill} variant={idx === 0 ? "gold" : "teal"} className="px-4 py-1.5 text-sm">
                  {pill}
                </Pill>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={hero.bookingHref} variant="primary">
                {hero.bookCta}
              </ButtonLink>
              <ButtonLink
                href={whatsappLink("السلام عليكم، أريد الاستفسار عن الحجامة")}
                variant="whatsapp"
                external
              >
                <WhatsAppIcon className="size-5" />
                {hero.whatsappCta}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden rounded-[8px] border border-line bg-paper-2">
              <Image
                src="/images/outils/tool-7.jpg"
                alt="كؤوس الحجامة في مركز أبو أويس للحجامة والطب البديل"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
