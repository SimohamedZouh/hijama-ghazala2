import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { homeContent } from "@/content/home";

export function HygieneSection() {
  const { hygiene } = homeContent;

  return (
    <Section className="border-b border-line bg-paper">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photos d'outils et équipements d'hygiène */}
          <div className="space-y-3 lg:col-span-5">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[8px] border border-line bg-paper-2">
              <Image
                src="/images/outils/tool-1.jpg"
                alt="مشارط للاستعمال الفردي في مركز أبو أويس"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-square overflow-hidden rounded-[8px] border border-line bg-paper-2">
                <Image
                  src="/images/outils/tool-4.jpg"
                  alt="أدوات الوقاية والنظافة في مركز أبو أويس"
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[8px] border border-line bg-paper-2">
                <Image
                  src="/images/outils/tool-3.jpg"
                  alt="غطاء سرير ورقي للاستعمال الفردي في مركز أبو أويس"
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Liste à filets dorés */}
          <div className="lg:col-span-7">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">{hygiene.title}</h2>
            <ul className="divide-y divide-gold/40 border-y border-gold/40">
              {hygiene.points.map((point) => (
                <li key={point} className="py-4 text-base text-ink/90">
                  <Text>{point}</Text>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
