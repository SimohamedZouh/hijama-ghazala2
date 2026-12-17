import React from "react";
import Image from "next/image";
import { ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TopoLines } from "@/components/decor/TopoLines";
import { homeContent } from "@/content/home";
import { whatsappLink } from "@/lib/whatsapp";

const badgeIcons = [Sparkles, ShieldCheck, Star, Users] as const;

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <Section className="overflow-hidden border-b border-line bg-paper py-12 md:py-20">
      <TopoLines tone="gold" />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne texte (droite en RTL) */}
          <div className="animate-hero lg:col-span-7">
            <h1 className="text-3xl font-bold leading-snug text-teal md:text-5xl md:leading-tight">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-ink/85 md:text-xl">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/booking" variant="primary">
                {hero.primaryCta}
              </ButtonLink>
              <ButtonLink href={whatsappLink()} variant="whatsapp" external>
                <WhatsAppIcon className="size-5" />
                {hero.whatsappCta}
              </ButtonLink>
            </div>
          </div>

          {/* Photo de salle avec dégradé teal granuleux (gauche en RTL) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[8px] border border-line bg-paper-2">
              <Image
                src="/images/salles/room-1.jpg"
                alt="غرفة العلاج في مركز أبو أويس للحجامة والطب البديل بأوريكة"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-deep/75 via-teal/20 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* 4 badges de confiance */}
        <ul className="mt-12 grid grid-cols-1 gap-3 border-t border-gold/40 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {hero.badges.map((badge, idx) => {
            const Icon = badgeIcons[idx % badgeIcons.length];
            return (
              <li
                key={badge.text}
                className="flex items-center gap-3 rounded-[8px] border border-line bg-paper-2/70 px-4 py-3 text-sm font-medium text-ink"
              >
                <Icon className="size-5 shrink-0 text-teal" strokeWidth={1.5} aria-hidden="true" />
                <span>{badge.text}</span>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
