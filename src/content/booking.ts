import { comprehensiveOffer, hijamaDetails, services } from "@/content/services";
import { siteConfig } from "@/content/site";

/**
 * Textes et options du formulaire de réservation (/booking)
 * Source : docs/01-infos-centre.md (§ الحجز) et docs/04-maquettes-pages.md (§ Réservation)
 */

export const bookingServiceIds = ["hijama", "massage", "ruqya", "comprehensive"] as const;
export type BookingServiceId = (typeof bookingServiceIds)[number];

export const genders = ["رجل", "امرأة"] as const;
export type Gender = (typeof genders)[number];

const hijama = services[0];
const massage = services[1];
const ruqya = services[2];

export interface BookingServiceOption {
  id: BookingServiceId;
  /** Nom utilisé dans le formulaire et le message WhatsApp */
  name: string;
  price: string;
  duration: string;
  /** Rappel affiché dans l'encart (ex. jeûne avant la hijama) */
  beforeNote?: string;
  /** Alias acceptés dans ?service= */
  aliases: readonly string[];
}

export const bookingOptions: readonly BookingServiceOption[] = [
  {
    id: "hijama",
    name: hijama.name,
    price: hijama.price,
    duration: hijama.duration,
    beforeNote: "قبل الجلسة: الصيام ساعتين",
    aliases: ["hijama", "الحجامة", hijama.name],
  },
  {
    id: "massage",
    name: massage.name,
    price: massage.price,
    duration: massage.duration,
    aliases: ["massage", "التدليك", massage.name],
  },
  {
    id: "ruqya",
    name: ruqya.name,
    price: ruqya.price,
    duration: ruqya.duration,
    aliases: ["ruqya", "الرقية", ruqya.name],
  },
  {
    id: "comprehensive",
    name: comprehensiveOffer.name,
    price: comprehensiveOffer.price,
    duration: comprehensiveOffer.totalDuration,
    beforeNote: "قبل الجلسة: الصيام ساعتين",
    aliases: ["comprehensive", comprehensiveOffer.name],
  },
] as const;

export function findBookingOption(value: string | null | undefined): BookingServiceOption | undefined {
  if (!value) return undefined;
  const v = value.trim();
  return bookingOptions.find((o) => o.id === v || o.aliases.includes(v));
}

export const bookingContent = {
  hero: {
    title: "حجز موعد",
    reassurance: siteConfig.booking.reassurance,
  },
  notices: [
    { label: "الحجامة للرجال", text: "يمكنكم القدوم مباشرة، والحجز مفضل" },
    { label: "النساء", text: "الاستقبال بالموعد مع معالِجة" },
  ],
  fields: {
    name: { label: "الاسم الكامل", placeholder: "الاسم والنسب" },
    phone: { label: "رقم الهاتف", placeholder: "06XXXXXXXX" },
    service: { label: "الخدمة", placeholder: "اختر الخدمة" },
    gender: { label: "الجنس" },
    date: { label: "اليوم", hint: "اختياري" },
    time: { label: "الساعة", hint: "اختياري" },
    note: { label: "ملاحظة", hint: "اختياري", placeholder: "أي معلومة تريد إخبارنا بها" },
    agree: {
      before: "اطلعت على ",
      link: "موانع الحجامة وتعليمات ما قبل الجلسة",
      href: "/services/hijama#contraindications",
    },
  },
  femaleNote: "سيتم استقبالك من طرف معالِجة",
  selectedTitle: "الخدمة المختارة",
  priceLabel: "السعر",
  durationLabel: "المدة",
  submit: "إرسال الحجز عبر واتساب",
  callPrefix: "أو اتصل بنا",
  errors: {
    name: "المرجو كتابة الاسم الكامل",
    phone: "رقم الهاتف غير صحيح (مثال: 06XXXXXXXX)",
    service: "المرجو اختيار الخدمة",
    gender: "المرجو اختيار رجل أو امرأة",
    datePast: "المرجو اختيار يوم قادم",
    note: "الملاحظة طويلة جداً (500 حرف كحد أقصى)",
    agree: "المرجو تأكيد الاطلاع على موانع الحجامة",
  },
  success: {
    title: "تم تجهيز طلبك!",
    subtitle: "سيتم فتح واتساب لإرسال الرسالة",
    receiptTitle: "ملخص الطلب",
    reminderTitle: "تذكير قبل الجلسة",
    hijamaReminders: hijamaDetails.before,
    generalReminder: siteConfig.booking.reassurance,
    reopen: "إعادة فتح واتساب",
    home: "العودة للرئيسية",
  },
  message: {
    greeting: siteConfig.booking.whatsappGreeting,
    name: "الاسم",
    phone: "الهاتف",
    service: "الخدمة",
    gender: "رجل/امرأة",
    date: "اليوم",
    time: "الساعة",
    note: "ملاحظة",
  },
} as const;
