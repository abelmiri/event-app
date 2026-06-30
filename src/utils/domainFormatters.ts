import type { DemandStatus } from "../types/domain"

export const demandStatusLabels: Record<DemandStatus, string> = {
  collecting: "در حال جمع‌شدن",
  nearThreshold: "نزدیک هماهنگی",
  coordinating: "در حال هماهنگی",
  offerSent: "پیشنهاد آماده",
  confirmed: "قطعی‌شده",
}

export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}
