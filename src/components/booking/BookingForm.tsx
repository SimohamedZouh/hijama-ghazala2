"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Phone } from "lucide-react";
import { Text } from "@/components/ui/Text";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TopoLines } from "@/components/decor/TopoLines";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  bookingContent as c,
  bookingOptions,
  bookingServiceIds,
  genders,
  type BookingServiceId,
} from "@/content/booking";
import { siteConfig } from "@/content/site";
import { bookingMessage, formatDateAr, timeSlots, todayISO, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

const schema = z.object({
  name: z.string().trim().min(2, { error: c.errors.name }),
  phone: z
    .string()
    .transform((s) => s.replace(/[\s.\-]/g, ""))
    .pipe(z.string().regex(/^(?:\+212|0)[5-7]\d{8}$/, { error: c.errors.phone })),
  service: z.enum(bookingServiceIds, { error: c.errors.service }),
  gender: z.enum(genders, { error: c.errors.gender }),
  date: z
    .string()
    .optional()
    .refine((d) => !d || d >= todayISO(), { error: c.errors.datePast }),
  time: z.string().optional(),
  note: z.string().trim().max(500, { error: c.errors.note }).optional(),
  agree: z.boolean().refine((v) => v === true, { error: c.errors.agree }),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

const SLOTS = timeSlots();

const inputClass =
  "w-full rounded-[8px] border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-ink/40 focus:border-teal focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/30 aria-[invalid=true]:border-caution";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-caution">
      {message}
    </p>
  );
}

interface BookingFormProps {
  defaultService?: BookingServiceId;
}

export function BookingForm({ defaultService }: BookingFormProps) {
  const [sent, setSent] = useState<{ data: FormOutput; link: string } | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      service: defaultService,
      gender: undefined,
      date: "",
      time: "",
      note: "",
      agree: false,
    },
  });

  const service = useWatch({ control, name: "service" });
  const gender = useWatch({ control, name: "gender" });
  const selected = bookingOptions.find((o) => o.id === service);

  const onSubmit = (data: FormOutput) => {
    const option = bookingOptions.find((o) => o.id === data.service)!;
    const link = whatsappLink(
      bookingMessage({
        name: data.name,
        phone: data.phone,
        serviceName: option.name,
        gender: data.gender,
        date: data.date ? formatDateAr(data.date) : undefined,
        time: data.time || undefined,
        note: data.note || undefined,
      })
    );
    setSent({ data, link });
    window.scrollTo({ top: 0, behavior: "smooth" });
    const popup = window.open(link, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(link);
    }
  };

  if (sent) return <BookingSuccess data={sent.data} link={sent.link} />;

  return (
    <div className="rounded-[8px] border border-line bg-paper p-5 md:p-8">
      {/* Avis d'accueil */}
      <ul className="mb-6 divide-y divide-line border-y border-gold/40">
        {c.notices.map((n) => (
          <li key={n.label} className="py-2.5 text-[15px]">
            <span className="font-bold text-teal">{n.label}: </span>
            <Text>{n.text}</Text>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Nom */}
        <div>
          <label htmlFor="bk-name" className="mb-1.5 block font-medium">
            {c.fields.name.label}
          </label>
          <input
            id="bk-name"
            type="text"
            autoComplete="name"
            placeholder={c.fields.name.placeholder}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "bk-name-err" : undefined}
            className={inputClass}
            {...register("name")}
          />
          <FieldError id="bk-name-err" message={errors.name?.message} />
        </div>

        {/* Téléphone */}
        <div>
          <label htmlFor="bk-phone" className="mb-1.5 block font-medium">
            {c.fields.phone.label}
          </label>
          <input
            id="bk-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder={c.fields.phone.placeholder}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "bk-phone-err" : undefined}
            className={cn(inputClass, "text-right")}
            {...register("phone")}
          />
          <FieldError id="bk-phone-err" message={errors.phone?.message} />
        </div>

        {/* Service */}
        <div>
          <label htmlFor="bk-service" className="mb-1.5 block font-medium">
            {c.fields.service.label}
          </label>
          <select
            id="bk-service"
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={errors.service ? "bk-service-err" : undefined}
            className={cn(inputClass, "appearance-auto")}
            {...register("service")}
          >
            <option value="">{c.fields.service.placeholder}</option>
            {bookingOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
          <FieldError id="bk-service-err" message={errors.service?.message} />

          {selected && (
            <div className="mt-3 rounded-[8px] border border-gold/60 bg-paper-2 p-4">
              <p className="mb-2 text-sm text-ink/70">{c.selectedTitle}</p>
              <p className="font-display text-xl text-teal">{selected.name}</p>
              <dl className="mt-2 space-y-1 text-[15px]">
                <div className="flex items-baseline">
                  <dt>{c.priceLabel}</dt>
                  <span className="leader" aria-hidden="true" />
                  <dd className="font-bold text-gold">
                    <Text>{selected.price}</Text>
                  </dd>
                </div>
                <div className="flex items-baseline">
                  <dt>{c.durationLabel}</dt>
                  <span className="leader" aria-hidden="true" />
                  <dd>
                    <Text>{selected.duration}</Text>
                  </dd>
                </div>
              </dl>
              {selected.beforeNote && (
                <p className="mt-3 border-t border-line pt-2 text-sm font-medium text-teal">
                  {selected.beforeNote}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Genre : bascule segmentée */}
        <fieldset aria-describedby={errors.gender ? "bk-gender-err" : undefined}>
          <legend className="mb-1.5 font-medium">{c.fields.gender.label}</legend>
          <div className="grid grid-cols-2 overflow-hidden rounded-[8px] border border-line">
            {genders.map((g, i) => (
              <label
                key={g}
                className={cn(
                  "cursor-pointer py-3 text-center transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset has-[:focus-visible]:ring-teal/40",
                  i > 0 && "border-s border-line",
                  gender === g ? "bg-teal text-paper" : "bg-paper hover:bg-paper-2"
                )}
              >
                <input type="radio" value={g} className="sr-only" {...register("gender")} />
                {g}
              </label>
            ))}
          </div>
          <FieldError id="bk-gender-err" message={errors.gender?.message} />
          {gender === "امرأة" && (
            <p className="mt-2 text-sm font-medium text-teal">{c.femaleNote}</p>
          )}
        </fieldset>

        {/* Jour */}
        <div>
          <label htmlFor="bk-date" className="mb-1.5 block font-medium">
            {c.fields.date.label}{" "}
            <span className="text-sm font-normal text-ink/60">({c.fields.date.hint})</span>
          </label>
          <input
            id="bk-date"
            type="date"
            aria-invalid={errors.date ? true : undefined}
            aria-describedby={errors.date ? "bk-date-err" : undefined}
            onFocus={(e) => {
              e.currentTarget.min = todayISO();
            }}
            className={inputClass}
            {...register("date")}
          />
          <FieldError id="bk-date-err" message={errors.date?.message} />
        </div>

        {/* Créneau */}
        <fieldset>
          <legend className="mb-1.5 font-medium">
            {c.fields.time.label}{" "}
            <span className="text-sm font-normal text-ink/60">({c.fields.time.hint})</span>
          </legend>
          <div dir="ltr" className="flex flex-wrap justify-end gap-2">
            {SLOTS.map((s) => (
              <label key={s} className="cursor-pointer">
                <input type="radio" value={s} className="peer sr-only" {...register("time")} />
                <span className="inline-block rounded-full border border-line px-3 py-1.5 text-sm tabular-nums transition-colors peer-checked:border-teal peer-checked:bg-teal peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-teal/40 hover:border-gold">
                  {s}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Note */}
        <div>
          <label htmlFor="bk-note" className="mb-1.5 block font-medium">
            {c.fields.note.label}{" "}
            <span className="text-sm font-normal text-ink/60">({c.fields.note.hint})</span>
          </label>
          <textarea
            id="bk-note"
            rows={3}
            placeholder={c.fields.note.placeholder}
            aria-invalid={errors.note ? true : undefined}
            aria-describedby={errors.note ? "bk-note-err" : undefined}
            className={inputClass}
            {...register("note")}
          />
          <FieldError id="bk-note-err" message={errors.note?.message} />
        </div>

        {/* Contre-indications */}
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              aria-invalid={errors.agree ? true : undefined}
              aria-describedby={errors.agree ? "bk-agree-err" : undefined}
              className="mt-1.5 size-5 shrink-0 accent-teal"
              {...register("agree")}
            />
            <span>
              {c.fields.agree.before}
              <Link
                href={c.fields.agree.href}
                target="_blank"
                className="font-medium text-teal underline decoration-gold underline-offset-4"
              >
                {c.fields.agree.link}
              </Link>
            </span>
          </label>
          <FieldError id="bk-agree-err" message={errors.agree?.message} />
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-[8px] border border-wa bg-wa px-6 py-4 text-lg font-semibold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:opacity-60"
          >
            <WhatsAppIcon className="size-5" />
            {c.submit}
          </button>
          <a
            href={`tel:${siteConfig.contact.phoneIntl}`}
            className="flex items-center justify-center gap-2 py-2 text-teal hover:underline"
          >
            <Phone className="size-4" aria-hidden="true" />
            {c.callPrefix}{" "}
            <span dir="ltr" className="tabular-nums">
              {siteConfig.contact.phoneDisplay}
            </span>
          </a>
        </div>
      </form>
    </div>
  );
}

function BookingSuccess({ data, link }: { data: FormOutput; link: string }) {
  const option = bookingOptions.find((o) => o.id === data.service)!;
  const s = c.success;
  const m = c.message;
  const withHijama = data.service === "hijama" || data.service === "comprehensive";

  const rows: { label: string; value: string }[] = [
    { label: m.name, value: data.name },
    { label: m.phone, value: data.phone },
    { label: m.service, value: option.name },
    { label: m.gender, value: data.gender },
  ];
  if (data.date) rows.push({ label: m.date, value: formatDateAr(data.date) });
  if (data.time) rows.push({ label: m.time, value: data.time });
  if (data.note) rows.push({ label: m.note, value: data.note });

  return (
    <div
      role="status"
      className="relative overflow-hidden rounded-[8px] border border-line bg-paper p-6 md:p-10"
    >
      <TopoLines tone="gold" className="opacity-25" />
      <div className="relative z-10">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-teal text-paper">
          <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
        </div>
        <h2 className="text-center text-2xl md:text-3xl">{s.title}</h2>
        <p className="mt-1 text-center text-ink/80">{s.subtitle}</p>

        <div className="mx-auto mt-8 max-w-md border-y border-dashed border-gold bg-paper/90 px-4 py-5">
          <p className="mb-3 text-center font-display text-teal">{s.receiptTitle}</p>
          <dl className="space-y-2 text-[15px]">
            {rows.map((r) => (
              <div key={r.label} className="flex items-baseline">
                <dt className="shrink-0 text-ink/70">{r.label}</dt>
                <span className="leader" aria-hidden="true" />
                <dd className="text-left font-medium break-words">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto mt-6 max-w-md rounded-[8px] border border-gold/60 bg-paper-2 p-4">
          <p className="mb-2 font-display text-teal">{s.reminderTitle}</p>
          {withHijama ? (
            <ul className="list-inside list-disc space-y-1 text-[15px]">
              {s.hijamaReminders.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[15px]">{s.generalReminder}</p>
          )}
        </div>

        <div className="mx-auto mt-8 flex max-w-md flex-col gap-3">
          <ButtonLink href={link} variant="whatsapp" external>
            <WhatsAppIcon className="size-5" />
            {s.reopen}
          </ButtonLink>
          <ButtonLink href="/" variant="outline">
            {s.home}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
