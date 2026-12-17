import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TopoLines } from "@/components/decor/TopoLines";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navigation } from "@/content/nav";
import { siteConfig } from "@/content/site";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-teal-deep text-paper pt-16 pb-12 border-t border-teal/40">
      {/* Lignes topographiques crème subtiles en arrière-plan */}
      <TopoLines tone="cream" className="opacity-15" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-paper/15">
          {/* 1. تعريف المركز والشعار */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold text-paper">
              {siteConfig.name}
            </h3>
            <p className="text-sm leading-relaxed text-paper/80">
              {siteConfig.tagline}
            </p>
            <p className="text-xs text-paper/60">
              {siteConfig.intro}
            </p>
          </div>

          {/* 2. روابط سريعة */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold text-gold">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              {navigation.main.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/80 hover:text-gold transition-colors inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/offers/comprehensive"
                  className="text-gold font-medium hover:underline inline-block"
                >
                  الحصة الشاملة (150 درهم)
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. أوقات العمل */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold text-gold flex items-center gap-2">
              <Clock size={18} strokeWidth={1.5} className="text-gold" />
              <span>أوقات العمل</span>
            </h4>
            <div className="space-y-2 text-sm text-paper/85">
              <p className="font-semibold text-paper">{siteConfig.hours.general}</p>
              <p className="text-xs text-paper/70">
                الرجال: {siteConfig.hours.men}
              </p>
              <p className="text-xs text-paper/70">
                النساء: {siteConfig.hours.women}
              </p>
            </div>
          </div>

          {/* 4. التواصل والعنوان */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold text-gold">الموقع والتواصل</h4>
            <ul className="space-y-3 text-sm text-paper/85">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} strokeWidth={1.5} className="text-gold shrink-0 mt-1" />
                <span>{siteConfig.location.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={18} strokeWidth={1.5} className="text-gold shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phoneDisplay}`}
                  className="hover:text-gold transition-colors"
                  dir="ltr"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsAppIcon size={18} className="text-wa shrink-0" />
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-wa transition-colors"
                >
                  واتساب المباشر
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={18} strokeWidth={1.5} className="text-gold shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-gold transition-colors text-xs"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>

            {/* شبكات التواصل */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-2.5 py-1 rounded-[6px] border border-paper/20 hover:border-gold hover:text-gold transition-colors"
              >
                فيسبوك
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-2.5 py-1 rounded-[6px] border border-paper/20 hover:border-gold hover:text-gold transition-colors"
              >
                إنستغرام
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-2.5 py-1 rounded-[6px] border border-paper/20 hover:border-gold hover:text-gold transition-colors"
              >
                تيك توك
              </a>
            </div>
          </div>
        </div>

        {/* التنبيه القانوني الإلزامي وحقوق النشر */}
        <div className="mt-8 pt-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-paper/70">
          <p className="leading-relaxed max-w-2xl text-center md:text-right text-paper/60">
            {siteConfig.disclaimer}
          </p>
          <p className="shrink-0 text-center md:text-left">
            جميع الحقوق محفوظة © 2026 {siteConfig.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
