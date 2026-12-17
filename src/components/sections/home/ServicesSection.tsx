import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Pill } from "@/components/ui/Pill";
import { Text } from "@/components/ui/Text";
import { TopoLines } from "@/components/decor/TopoLines";
import { RuqyaArchIllustration } from "@/components/decor/RuqyaArchIllustration";
import { services } from "@/content/services";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";

const servicePhotos: Record<string, { src: string; alt: string }> = {
  hijama: {
    src: "/images/outils/tool-7.jpg",
    alt: "كؤوس الحجامة في مركز أبو أويس",
  },
  massage: {
    src: "/images/salles/room-1.jpg",
    alt: "غرفة التدليك العلاجي في مركز أبو أويس",
  },
  ruqya: {
    src: "/images/salles/room-1.jpg",
    alt: "غرفة الرقية الشرعية في مركز أبو أويس",
  },
};

export function ServicesSection() {
  const { servicesList } = homeContent;

  return (
    <Section className="overflow-hidden border-b border-line bg-paper">
      <TopoLines tone="gold" className="opacity-60" />

      <Container className="relative z-10">
        <h2 className="mb-10 text-3xl font-bold md:text-4xl">{servicesList.title}</h2>

        {/* Liste d'apothicaire séparée par des filets fins */}
        <ul className="divide-y divide-gold/40 border-y border-gold/40">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={service.href}
                className="group flex flex-col gap-5 py-7 transition-colors hover:bg-paper-2/40 sm:flex-row sm:items-center sm:justify-between sm:px-3"
              >
                <div className="flex items-start gap-5">
                  {/* Vignette arche 92×112 avec verre cannelé */}
                  <div className="arch fluted relative flex h-[112px] w-[92px] shrink-0 items-center justify-center overflow-hidden border border-line bg-paper-2">
                    {service.slug === "ruqya" ? (
                      <RuqyaArchIllustration compact className="h-full w-full" />
                    ) : (
                      <Image
                        src={servicePhotos[service.slug]?.src ?? "/images/salles/room-1.jpg"}
                        alt={servicePhotos[service.slug]?.alt ?? service.name}
                        fill
                        sizes="92px"
                        className="object-cover"
                      />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-[26px] font-bold text-teal transition-colors group-hover:text-teal-deep md:text-[30px]">
                        {service.name}
                      </h3>
                      <Pill variant="gold">
                        {servicesList.pills[service.slug] ?? service.bookingMode}
                      </Pill>
                    </div>
                    <p className="mt-2 max-w-xl text-base text-ink/85">
                      <Text>{service.summary}</Text>
                    </p>
                  </div>
                </div>

                {/* Prix doré à gauche */}
                <div className="shrink-0 sm:text-left">
                  <span className="font-display text-2xl font-bold text-gold md:text-3xl">
                    {service.price}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {/* Avertissement légal obligatoire dans un cadre doré fin */}
        <div className="mt-8 rounded-[8px] border border-gold/50 bg-paper-2/70 px-5 py-4 text-center text-[15px] text-ink/90">
          {siteConfig.disclaimer}
        </div>
      </Container>
    </Section>
  );
}
