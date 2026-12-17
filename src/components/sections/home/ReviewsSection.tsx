import React from "react";
import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";

export function ReviewsSection() {
  const { reviews } = homeContent;
  const items = siteConfig.reviews.items;

  return (
    <Section className="border-b border-line bg-paper">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span
                dir="ltr"
                className="font-display text-5xl font-bold tabular-nums text-gold md:text-6xl"
              >
                {reviews.rating}
              </span>
              <Star
                className="size-8 fill-gold text-gold"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 font-display text-xl text-teal">{reviews.countLine}</p>
          </div>

          <ButtonLink href={siteConfig.reviews.url} variant="outline" external>
            {reviews.cta}
          </ButtonLink>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {items.map((item) => (
            <article
              key={`${item.author}-${item.text.slice(0, 20)}`}
              className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-[8px] border border-line bg-paper-2 p-6 sm:w-[46%] lg:w-[32%]"
            >
              <div>
                <div className="mb-4 flex items-center gap-1 text-gold" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="size-4 fill-gold" strokeWidth={1.5} />
                  ))}
                </div>
                <p dir="auto" className="text-base leading-relaxed text-ink/90">
                  {item.text}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-gold/30 pt-3">
                <p dir="auto" className="font-display text-sm font-bold text-teal">
                  {item.author}
                </p>
                <span className="text-xs text-ink/60">{reviews.sourceLabel}</span>
              </div>
            </article>
          ))}

          <article className="flex w-[85%] shrink-0 snap-start flex-col items-center justify-center rounded-[8px] border border-gold/60 bg-teal-deep p-6 text-center text-paper sm:w-[46%] lg:w-[32%]">
            <div className="flex items-center gap-1 text-gold" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} className="size-5 text-gold" strokeWidth={1.5} />
              ))}
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold text-paper">
              {reviews.inviteTitle}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/85">
              {reviews.inviteText}
            </p>
            <ButtonLink
              href={siteConfig.reviews.url}
              variant="outline"
              external
              className="mt-6 border-gold bg-gold/15 text-paper hover:bg-gold/25"
            >
              {reviews.inviteCta}
            </ButtonLink>
          </article>
        </div>
      </Container>
    </Section>
  );
}
