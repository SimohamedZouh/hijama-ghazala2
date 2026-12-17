import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Pill } from "@/components/ui/Pill";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Text } from "@/components/ui/Text";
import { TopoLines } from "@/components/decor/TopoLines";
import { OurikaSection } from "@/components/sections/home/OurikaSection";
import { aboutPageContent } from "@/content/about";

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

export const metadata = aboutPageContent.metadata;

export default function AboutPage() {
  const { hero, story, formation, stats, femaleTherapist, principles } = aboutPageContent;

  return (
    <main>
      {/* Hero façade + dégradé teal granuleux */}
      <Section className="overflow-hidden border-b border-line bg-teal-deep py-14 text-paper md:py-22">
        <TopoLines tone="cream" />
        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="text-3xl font-bold leading-snug text-paper md:text-5xl">
                {hero.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-paper/85 md:text-xl">
                {hero.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px] border border-paper/20 bg-paper-2">
                <Image
                  src="/images/facade/facade-1.jpg"
                  alt="واجهة مركز أبو أويس للحجامة والطب البديل في بوميا، أوريكة"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-deep/60 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* « قصتنا » asymétrique, photo débordant la section */}
      <Section className="border-b border-line bg-paper">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold md:text-4xl">{story.title}</h2>
              <p className="mt-5 text-lg font-medium text-ink">{story.bio}</p>
              <p className="mt-3 text-base text-ink/85">{story.distinction}</p>

              <blockquote className="mt-6 border-s-2 border-gold ps-4 text-ink/90">
                « <Text>{story.quote}</Text> »
              </blockquote>
            </div>

            <div className="lg:col-span-5 lg:-mt-24">
              <div className="relative z-20 rounded-[8px] border border-gold/50 bg-paper p-2">
                <div className="relative aspect-square w-full overflow-hidden rounded-[6px] bg-paper-2">
                  <Image
                    src="/images/therapeute/abou-ouaiss.jpg"
                    alt="أبو أويس — صاحب مركز أبو أويس للحجامة والطب البديل بأوريكة"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* « التكوين والشهادات » (cartes papier) */}
      <Section className="border-b border-line bg-paper-2/50">
        <Container>
          <h2 className="text-3xl font-bold md:text-4xl">{formation.title}</h2>
          <p className="mt-4 max-w-3xl text-base text-ink/90">
            <Text>{formation.summary}</Text>
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {certificateImages.map((cert) => (
              <div
                key={cert.src}
                className="relative aspect-[4/3] overflow-hidden rounded-[8px] border border-line bg-paper p-2"
              >
                <Image
                  src={cert.src}
                  alt={cert.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 32vw"
                  className="object-contain p-2"
                />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Chiffres dorés (2020 / 10 / 3 / +30) */}
      <Section className="border-b border-line bg-paper py-10 md:py-14">
        <Container>
          <dl className="grid grid-cols-2 divide-y divide-gold/30 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center px-4 py-5 text-center"
              >
                <dt className="order-2 mt-2 text-sm text-ink/80 md:text-base">
                  {stat.label}
                </dt>
                <dd
                  dir="ltr"
                  className="order-1 font-display text-3xl font-bold tabular-nums text-gold md:text-5xl"
                >
                  {stat.number}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* « المعالِجة » */}
      <Section className="border-b border-line bg-paper-2/50">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="arch relative aspect-[3/4] w-full overflow-hidden border border-line bg-paper-2">
                <Image
                  src="/images/salles/room-1.jpg"
                  alt="غرفة العلاج في مركز أبو أويس لاستقبال النساء بالموعد"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="fluted pointer-events-none absolute inset-y-0 start-0 w-1/2"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <Pill variant="teal" className="mb-3 px-4 py-1 text-sm">
                {femaleTherapist.badge}
              </Pill>
              <h2 className="text-3xl font-bold md:text-4xl">{femaleTherapist.title}</h2>
              <p className="mt-4 text-base text-ink/90">{femaleTherapist.note}</p>

              <div className="mt-7">
                <ButtonLink href="/booking" variant="primary">
                  {femaleTherapist.cta}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* « مبادئنا » en liste à filets (4 principes) */}
      <Section className="border-b border-line bg-paper">
        <Container className="max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">{principles.title}</h2>
          <dl className="divide-y divide-gold/40 border-y border-gold/40">
            {principles.items.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
              >
                <dt className="font-display text-xl font-bold text-teal sm:col-span-4">
                  {item.title}
                </dt>
                <dd className="text-base text-ink/85 sm:col-span-8">{item.desc}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 rounded-[8px] border border-gold/50 bg-paper-2/70 px-5 py-4 text-center text-[15px] text-ink/85">
            {principles.disclaimer}
          </div>
        </Container>
      </Section>

      {/* Bande « من قلب أوريكة » */}
      <OurikaSection />
    </main>
  );
}
