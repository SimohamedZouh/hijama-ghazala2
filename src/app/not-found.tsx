import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TopoLines } from "@/components/decor/TopoLines";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center">
      <Section className="relative overflow-hidden w-full text-center py-20">
        <TopoLines tone="gold" className="opacity-30" />
        <Container className="relative z-10 max-w-lg mx-auto">
          <span className="font-display text-7xl md:text-8xl font-bold text-gold block mb-2">
            404
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-teal mb-4">
            الصفحة غير موجودة
          </h1>
          <p className="text-base text-ink/80 mb-8 leading-relaxed">
            عذراً، الصفحة التي تبحث عنها غير متوفرة أو قد تم تغيير مسارها. يمكنك العودة للصفحة الرئيسية واستكشاف خدماتنا.
          </p>
          <div className="flex justify-center gap-4">
            <ButtonLink href="/" variant="primary">
              العودة للرئيسية
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              تواصل معنا
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </main>
  );
}
