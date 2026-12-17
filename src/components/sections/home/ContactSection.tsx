import React from "react";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

export function ContactSection() {
  const { contact } = homeContent;

  return (
    <Section className="bg-paper-2/50">
      <Container>
        <h2 className="mb-10 text-3xl font-bold md:text-4xl">{contact.title}</h2>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Coordonnées en liste à filets dorés */}
          <div className="lg:col-span-5">
            <dl className="divide-y divide-gold/40 border-y border-gold/40">
              <div className="py-4">
                <dt className="flex items-center gap-2 text-sm text-ink/70">
                  <MapPin className="size-4 text-teal" strokeWidth={1.5} aria-hidden="true" />
                  {contact.addressLabel}
                </dt>
                <dd className="mt-1 text-base font-medium text-ink">
                  {siteConfig.location.address}
                </dd>
              </div>

              <div className="py-4">
                <dt className="flex items-center gap-2 text-sm text-ink/70">
                  <Phone className="size-4 text-teal" strokeWidth={1.5} aria-hidden="true" />
                  {contact.phoneLabel}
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
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`tel:${siteConfig.contact.phoneIntl}`} variant="primary">
                <Phone className="size-4" strokeWidth={1.5} aria-hidden="true" />
                {contact.callCta}
              </ButtonLink>
              <ButtonLink href={whatsappLink()} variant="whatsapp" external>
                <WhatsAppIcon className="size-5" />
                {contact.whatsappCta}
              </ButtonLink>
            </div>
          </div>

          {/* Carte Google Maps chargée au clic */}
          <div className="lg:col-span-7">
            <MapEmbed
              showLabel={contact.showMap}
              openMapsLabel={contact.openMaps}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
