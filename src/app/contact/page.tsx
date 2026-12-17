import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Text } from "@/components/ui/Text";
import { MountainRidges } from "@/components/decor/MountainRidges";
import { contactPageContent } from "@/content/faq-contact";
import { siteConfig } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = contactPageContent.metadata;

export default function ContactPage() {
  const { hero, infoTitle, infoLabels, hoursTitle, directions, map, socialTitle, socialLinks, cta } =
    contactPageContent;

  return (
    <main>
      {/* Bande Ourika en haut */}
      <section className="relative overflow-hidden bg-[#C9DCDC]">
        <MountainRidges className="pointer-events-none absolute inset-0 h-full w-full" />
        <Container className="relative z-10 pb-36 pt-14 text-center md:pb-48 md:pt-20">
          <div className="animate-hero mx-auto max-w-2xl rounded-[8px] border border-gold/70 bg-paper/92 px-6 py-6 md:px-10 md:py-8">
            <h1 className="text-halo text-4xl font-bold text-teal-deep md:text-5xl">
              {hero.title}
            </h1>
            <p className="text-halo mx-auto mt-3 max-w-xl text-lg font-medium text-ink">
              {hero.subtitle}
            </p>
          </div>
        </Container>
      </section>

      {/* Liste de contact à filets dorés + Horaires en tableau */}
      <Section className="border-b border-line bg-paper">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Coordonnées en liste à filets */}
            <div className="lg:col-span-6">
              <h2 className="mb-6 text-3xl font-bold">{infoTitle}</h2>
              <dl className="divide-y divide-gold/40 border-y border-gold/40">
                <div className="py-4">
                  <dt className="flex items-center gap-2 text-sm text-ink/70">
                    <Phone className="size-4 text-teal" strokeWidth={1.5} aria-hidden="true" />
                    {infoLabels.phone}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${siteConfig.contact.phoneIntl}`}
                      dir="ltr"
                      className="inline-block font-display text-xl font-bold tabular-nums text-teal hover:underline"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="flex items-center gap-2 text-sm text-ink/70">
                    <WhatsAppIcon className="size-4 text-teal" />
                    {infoLabels.whatsapp}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-teal underline decoration-gold underline-offset-4 hover:text-teal-deep"
                    >
                      {infoLabels.whatsappText}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="flex items-center gap-2 text-sm text-ink/70">
                    <MapPin className="size-4 text-teal" strokeWidth={1.5} aria-hidden="true" />
                    {infoLabels.address}
                  </dt>
                  <dd className="mt-1 text-base font-medium text-ink">
                    {siteConfig.location.address}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="flex items-center gap-2 text-sm text-ink/70">
                    <Mail className="size-4 text-teal" strokeWidth={1.5} aria-hidden="true" />
                    {infoLabels.email}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      dir="ltr"
                      className="inline-block text-base text-teal hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Horaires en tableau */}
            <div className="lg:col-span-6">
              <h2 className="mb-6 text-3xl font-bold">{hoursTitle}</h2>
              <table className="w-full border-collapse border-y border-gold/40 text-right">
                <tbody className="divide-y divide-gold/40">
                  {siteConfig.hours.table.map((row) => (
                    <tr key={row.audience}>
                      <th
                        scope="row"
                        className="py-4 pe-4 align-top font-display text-lg font-bold text-teal"
                      >
                        {row.audience}
                      </th>
                      <td className="py-4 text-base text-ink/90">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Réseaux sociaux */}
              <div className="mt-8">
                <h3 className="mb-3 text-xl font-bold text-teal">{socialTitle}</h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <ButtonLink
                      key={social.name}
                      href={social.href}
                      variant="outline"
                      className="px-4 py-2 text-sm"
                      external
                    >
                      {social.name}
                    </ButtonLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* « كيف تصل » + Carte Google Maps */}
      <Section className="border-b border-line bg-paper-2/50">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="mb-6 text-3xl font-bold">{directions.title}</h2>
              <dl className="divide-y divide-gold/40 border-y border-gold/40">
                {directions.rows.map((row) => (
                  <div key={row.label} className="py-4">
                    <dt className="font-display text-base font-bold text-teal">{row.label}</dt>
                    <dd className="mt-1 text-base text-ink/90">
                      <Text>{row.value}</Text>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <h2 className="mb-6 text-3xl font-bold">{map.title}</h2>
              <MapEmbed showLabel={map.showMap} openMapsLabel={map.openMaps} />
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA réserver */}
      <Section className="bg-paper">
        <Container className="max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-teal">{cta.title}</h2>
          <p className="mt-3 text-lg text-ink/80">{cta.subtitle}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/booking" variant="primary">
              {cta.bookCta}
            </ButtonLink>
            <ButtonLink href={whatsappLink()} variant="whatsapp" external>
              <WhatsAppIcon className="size-5" />
              {cta.whatsappCta}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </main>
  );
}
