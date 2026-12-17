import { siteConfig } from "@/content/site";
import { bookingContent } from "@/content/booking";

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export interface BookingMessageData {
  name: string;
  phone: string;
  serviceName: string;
  gender: string;
  date?: string;
  time?: string;
  note?: string;
}

/** Message WhatsApp pré-rempli (format défini dans la skill reservation-whatsapp). */
export function bookingMessage(b: BookingMessageData): string {
  const m = bookingContent.message;
  const lines = [
    `${m.greeting} ${b.serviceName}`,
    "",
    `${m.name}: ${b.name}`,
    `${m.phone}: ${b.phone}`,
    `${m.service}: ${b.serviceName}`,
    `${m.gender}: ${b.gender}`,
  ];
  if (b.date) lines.push(`${m.date}: ${b.date}`);
  if (b.time) lines.push(`${m.time}: ${b.time}`);
  if (b.note) lines.push(`${m.note}: ${b.note}`);
  return lines.join("\n");
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Créneaux de réservation : de slotStart jusqu'au dernier créneau avant slotEnd. */
export function timeSlots(): string[] {
  const { slotStart, slotEnd, slotMinutes } = siteConfig.booking;
  const slots: string[] = [];
  for (let t = toMinutes(slotStart); t < toMinutes(slotEnd); t += slotMinutes) {
    const h = String(Math.floor(t / 60)).padStart(2, "0");
    const m = String(t % 60).padStart(2, "0");
    slots.push(`${h}:${m}`);
  }
  return slots;
}

/** Date du jour au format YYYY-MM-DD (heure locale du navigateur). */
export function todayISO(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

/** « 2026-11-27 » → « الجمعة 27 نونبر 2026 » (arabe marocain). */
export function formatDateAr(iso: string): string {
  const [y, mo, d] = iso.split("-").map(Number);
  if (!y || !mo || !d) return iso;
  return new Intl.DateTimeFormat("ar-MA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
    numberingSystem: "latn",
  }).format(new Date(Date.UTC(y, mo - 1, d)));
}
