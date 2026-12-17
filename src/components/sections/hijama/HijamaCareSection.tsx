import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { hijamaPageContent } from "@/content/hijama";

export function HijamaCareSection() {
  const { beforeAfter, marks } = hijamaPageContent;

  return (
    <Section className="border-b border-line bg-paper-2/50">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Avant la séance + الآثار بعد الجلسة */}
          <div className="space-y-10 lg:col-span-5">
            <div>
              <h2 className="mb-5 text-2xl font-bold md:text-3xl">
                {beforeAfter.beforeTitle}
              </h2>
              <ul className="divide-y divide-gold/40 border-y border-gold/40">
                {beforeAfter.beforeItems.map((item) => (
                  <li key={item} className="py-4 text-base text-ink/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-bold md:text-3xl">{marks.title}</h2>
              <div className="space-y-3 rounded-[8px] border border-line bg-paper p-5 text-base text-ink/90">
                <p>
                  <Text>{marks.text}</Text>
                </p>
                <p>
                  <Text>{marks.clothingNote}</Text>
                </p>
              </div>
            </div>
          </div>

          {/* Tableau chronologique « بعد الحجامة » (4 lignes) */}
          <div className="lg:col-span-7">
            <h2 className="mb-5 text-2xl font-bold md:text-3xl">
              {beforeAfter.afterTitle}
            </h2>
            <div className="overflow-x-auto rounded-[8px] border border-line bg-paper">
              <table className="w-full border-collapse text-right">
                <thead>
                  <tr className="border-b border-gold/50 bg-paper-2/70">
                    <th className="px-5 py-3.5 font-display text-base font-bold text-teal">
                      {beforeAfter.timeHeader}
                    </th>
                    <th className="px-5 py-3.5 font-display text-base font-bold text-teal">
                      {beforeAfter.actionHeader}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/30">
                  {beforeAfter.afterRows.map((row) => (
                    <tr key={row.time}>
                      <th
                        scope="row"
                        className="whitespace-nowrap px-5 py-4 align-top font-display text-base font-bold text-gold"
                      >
                        {row.time}
                      </th>
                      <td className="px-5 py-4 text-base text-ink/90">
                        {row.instruction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
