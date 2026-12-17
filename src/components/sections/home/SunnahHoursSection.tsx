import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SunnahDays } from "@/components/home/SunnahDays";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";

export function SunnahHoursSection() {
  return (
    <Section className="border-b border-line bg-paper-2/50">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Jours sunna */}
          <div className="lg:col-span-6">
            <SunnahDays />
          </div>

          {/* Horaires en tableau simple de 3 lignes */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 text-2xl md:text-3xl">{homeContent.sunnah.hoursTitle}</h3>

            <table className="w-full border-collapse border-y border-gold/40 text-right">
              <tbody className="divide-y divide-gold/40">
                {siteConfig.hours.table.map((row) => (
                  <tr key={row.audience}>
                    <th
                      scope="row"
                      className="py-4 pe-4 font-display text-lg font-bold text-teal align-top"
                    >
                      {row.audience}
                    </th>
                    <td className="py-4 text-base text-ink/90">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </Section>
  );
}
