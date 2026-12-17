"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { navigation } from "@/content/nav";
import { siteConfig } from "@/content/site";
import { Menu, X } from "lucide-react";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-paper/95 backdrop-blur-sm">
      <Container className="flex h-20 items-center justify-between">
        {/* Logo à droite (RTL) */}
        <Link href="/" className="flex flex-col select-none group">
          <span className="font-display text-xl md:text-2xl font-bold text-teal transition-colors group-hover:text-teal-deep">
            {siteConfig.shortName}
          </span>
          <span className="text-[11px] md:text-xs text-ink/70 -mt-1 font-sans">
            للحجامة والطب البديل — أوريكة
          </span>
        </Link>

        {/* Menu Desktop au centre */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navigation.main.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-base font-medium rounded-[8px] transition-colors ${
                  isActive
                    ? "text-teal bg-paper-2 font-bold"
                    : "text-ink/80 hover:text-teal hover:bg-paper-2/60"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Actions à gauche (RTL) */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href="/booking" variant="primary" className="py-2.5 px-5 text-sm">
              احجز موعدك
            </ButtonLink>
          </div>

          {/* Bouton Menu Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-[8px] border border-line text-teal hover:bg-paper-2 transition-colors cursor-pointer touch-manipulation"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      {/* Menu Déroulant Mobile */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-paper px-5 py-6">
          <nav className="flex flex-col space-y-3">
            {navigation.main.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-[8px] text-lg font-medium transition-colors ${
                    isActive
                      ? "bg-paper-2 text-teal font-bold"
                      : "text-ink hover:bg-paper-2/60 hover:text-teal"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="mt-6 pt-6 border-t border-line flex flex-col gap-3">
            <ButtonLink
              href="/booking"
              variant="primary"
              className="w-full text-center"
              onClick={() => setMobileOpen(false)}
            >
              احجز موعدك الآن
            </ButtonLink>
            <ButtonLink
              href={siteConfig.contact.whatsappUrl}
              variant="whatsapp"
              className="w-full text-center"
              external
            >
              تواصل عبر واتساب
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
