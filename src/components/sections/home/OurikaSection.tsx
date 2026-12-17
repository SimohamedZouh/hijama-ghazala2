import React from "react";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { MountainRidges } from "@/components/decor/MountainRidges";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";

export function OurikaSection() {
  const { ourikaSection } = homeContent;

  return (
    <section className="relative overflow-hidden bg-[#C9DCDC]">
      <MountainRidges className="pointer-events-none absolute inset-0 h-full w-full" />

      <Container className="relative z-10 pb-36 pt-12 text-center md:pb-52 md:pt-18">
        <Reveal>
          <div className="mx-auto max-w-2xl rounded-[8px] border border-gold/70 bg-paper/92 px-6 py-7 md:px-10 md:py-9">
            <h2 className="text-halo text-3xl font-bold text-teal-deep md:text-5xl">
              {ourikaSection.title}
            </h2>
            <p className="text-halo mx-auto mt-4 max-w-xl text-lg font-medium text-ink md:text-xl">
              {ourikaSection.desc}
            </p>
            <div className="mt-7">
              <ButtonLink href={siteConfig.location.mapsUrl} variant="primary" external>
                <MapPin className="size-5" strokeWidth={1.5} aria-hidden="true" />
                {ourikaSection.buttonText}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
