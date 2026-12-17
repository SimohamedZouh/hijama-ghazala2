import React from "react";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { FirstVisitSection } from "@/components/sections/home/FirstVisitSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { OfferSection } from "@/components/sections/home/OfferSection";
import { HygieneSection } from "@/components/sections/home/HygieneSection";
import { OwnerSection } from "@/components/sections/home/OwnerSection";
import { StatsSection } from "@/components/sections/home/StatsSection";
import { SunnahHoursSection } from "@/components/sections/home/SunnahHoursSection";
import { ReviewsSection } from "@/components/sections/home/ReviewsSection";
import { OurikaSection } from "@/components/sections/home/OurikaSection";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { ContactSection } from "@/components/sections/home/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FirstVisitSection />
      <ServicesSection />
      <OfferSection />
      <HygieneSection />
      <OwnerSection />
      <StatsSection />
      <SunnahHoursSection />
      <ReviewsSection />
      <OurikaSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
