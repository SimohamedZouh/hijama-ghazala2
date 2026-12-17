import React, { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TopoLines } from "@/components/decor/TopoLines";
import { BookingForm } from "@/components/booking/BookingForm";
import { BookingFormWithParams } from "@/components/booking/BookingFormWithParams";
import { bookingContent } from "@/content/booking";
import { siteConfig } from "@/content/site";

export const metadata = {
  title: bookingContent.hero.title,
  description: `${siteConfig.booking.reassurance} — حجز موعد الحجامة والتدليك والرقية في أوريكة، بوميا (ضواحي مراكش).`,
};

export default function BookingPage() {
  return (
    <main>
      <Section className="relative overflow-hidden border-b border-line bg-paper-2">
        <TopoLines tone="gold" className="opacity-30" />
        <Container className="relative z-10 py-10 text-center md:py-14">
          <h1 className="mb-3 text-3xl font-bold md:text-5xl">{bookingContent.hero.title}</h1>
          <p className="mx-auto max-w-2xl text-lg text-ink/80">{bookingContent.hero.reassurance}</p>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-2xl py-8 md:py-12">
          <Suspense fallback={<BookingForm />}>
            <BookingFormWithParams />
          </Suspense>
        </Container>
      </Section>
    </main>
  );
}
