"use client";

import { useSearchParams } from "next/navigation";
import { BookingForm } from "@/components/booking/BookingForm";
import { findBookingOption } from "@/content/booking";

/** Lit ?service= (id ou nom arabe) et pré-sélectionne la prestation. */
export function BookingFormWithParams() {
  const params = useSearchParams();
  const option = findBookingOption(params.get("service"));
  return <BookingForm key={option?.id ?? "none"} defaultService={option?.id} />;
}
