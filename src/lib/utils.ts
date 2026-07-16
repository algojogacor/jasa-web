import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Map an accent name to its CSS color variable. */
export const accentBg: Record<"cobalt" | "yellow" | "teal" | "coral", string> = {
  cobalt: "bg-[var(--cobalt)]",
  yellow: "bg-[var(--yellow)]",
  teal: "bg-[var(--teal)]",
  coral: "bg-[var(--coral)]",
};

export const accentText: Record<"cobalt" | "yellow" | "teal" | "coral", string> = {
  cobalt: "text-[var(--cobalt)]",
  yellow: "text-[var(--yellow)]",
  teal: "text-[var(--teal)]",
  coral: "text-[var(--coral)]",
};

export const accentShadow: Record<"cobalt" | "yellow" | "teal" | "coral", string> = {
  cobalt: "nb-shadow-cobalt",
  yellow: "nb-shadow-yellow",
  teal: "nb-shadow-teal",
  coral: "nb-shadow-coral",
};

/** Build a wa.me link with a pre-filled message. */
export function buildWhatsAppLink(message: string, base = "https://wa.me/6281234567890") {
  return `${base}?text=${encodeURIComponent(message)}`;
}
