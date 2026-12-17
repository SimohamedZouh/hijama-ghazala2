import React from "react";
import { HijamaHeroSection } from "@/components/sections/hijama/HijamaHeroSection";
import { HijamaProcessSection } from "@/components/sections/hijama/HijamaProcessSection";
import { HijamaTypesSection } from "@/components/sections/hijama/HijamaTypesSection";
import { HijamaCareSection } from "@/components/sections/hijama/HijamaCareSection";
import { HijamaContraindicationsSection } from "@/components/sections/hijama/HijamaContraindicationsSection";
import { HijamaPracticalSection } from "@/components/sections/hijama/HijamaPracticalSection";
import { HygieneSection } from "@/components/sections/home/HygieneSection";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { hijamaPageContent } from "@/content/hijama";

export const metadata = hijamaPageContent.metadata;

export default function HijamaPage() {
  const { stickyBar } = hijamaPageContent;

  return (
    <main className="pb-20 md:pb-0">
      <HijamaHeroSection />
      <HijamaProcessSection />
      <HijamaTypesSection />
      <HijamaCareSection />
      <HijamaContraindicationsSection />
      <HygieneSection />
      <HijamaPracticalSection />

      <MobileStickyBar
        price={stickyBar.price}
        bookingUrl={stickyBar.bookingHref}
        buttonText={stickyBar.buttonText}
      />
    </main>
  );
}
