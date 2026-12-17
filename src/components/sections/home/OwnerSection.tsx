import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Text } from "@/components/ui/Text";
import { siteConfig } from "@/content/site";
import { homeContent } from "@/content/home";

const certificateImages = [
  {
    src: "/images/certificats/cert-3.jpg",
    alt: "شهادة التكوين في الكايروبراكتيك — مراكش",
  },
  {
    src: "/images/certificats/cert-4.jpg",
    alt: "دبلوم تقني في الحجامة — أكاديمية ماهر",
  },
  {
    src: "/images/certificats/cert-2.jpg",
    alt: "شهادة الكفاءة المهنية في الحجامة (Cupping Thérapie)",
  },
] as const;

export function OwnerSection() {
  const { owner } = homeContent;

  return (
    <Section className="border-b border-line bg-paper-2/50">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photo demi-largeur */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden rounded-[8px] border border-line bg-paper-2">
              <Image
                src="/images/therapeute/abou-ouaiss.jpg"
                alt="أبو أويس — معالج بالحجامة والطب البديل في أوريكة"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Texte + chiffres + certificats */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-ink/70">{siteConfig.owner.title}</p>
            <h2 className="mt-1 text-3xl font-bold md:text-4xl">{siteConfig.owner.name}</h2>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-gold/40 py-4">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold text-gold md:text-6xl">
                  {siteConfig.owner.experienceYears}
                </span>
                <span className="font-display text-xl text-teal">{owner.yearsLabel}</span>
              </div>
              <span className="text-base text-ink/80">{owner.sinceLine}</span>
            </div>

            <blockquote className="mt-6 border-s-2 border-gold ps-4 text-ink/90">
              « <Text>{siteConfig.owner.story}</Text> »
            </blockquote>

            {/* 3 vignettes certificats */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {certificateImages.map((cert) => (
                <div
                  key={cert.src}
                  className="relative aspect-[4/3] overflow-hidden rounded-[8px] border border-line bg-paper p-1"
                >
                  <Image
                    src={cert.src}
                    alt={cert.alt}
                    fill
                    sizes="(max-width: 1024px) 30vw, 18vw"
                    className="object-contain p-1"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8">
              <ButtonLink href="/about" variant="outline">
                {owner.link}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
