import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getBeltColor(belt: string): string {
  const beltLower = belt.toLowerCase();

  // Kids belts & Adult belts
  if (beltLower.includes("white")) {
    return "bg-white/90 [&_p]:text-black [&_p]:font-bold";
  } else if (beltLower.includes("grey")) {
    return "bg-gray-400/90";
  } else if (beltLower.includes("yellow")) {
    return "bg-yellow-500/90";
  } else if (beltLower.includes("orange")) {
    return "bg-orange-500/90";
  } else if (beltLower.includes("green")) {
    return "bg-green-600/90";
  } else if (beltLower.includes("blue")) {
    return "bg-blue-600/90";
  } else if (beltLower.includes("purple")) {
    return "bg-purple-600/90";
  } else if (beltLower.includes("brown")) {
    return "bg-amber-800/90";
  } else if (beltLower.includes("black")) {
    return "bg-black/90";
  }

  // Default fallback
  return "bg-black/80";
}

// Ramadan dates - update yearly
export const RAMADAN_PERIODS = [
  { year: 2026, start: new Date("2026-02-18"), end: new Date("2026-03-20") },
  { year: 2027, start: new Date("2027-02-07"), end: new Date("2027-03-09") },
  { year: 2028, start: new Date("2028-01-27"), end: new Date("2028-02-26") },
];

export function isRamadan(): boolean {
  const today = new Date();
  const currentYear = today.getFullYear();

  const ramadanPeriod = RAMADAN_PERIODS.find(
    (period) => period.year === currentYear,
  );

  if (!ramadanPeriod) {
    return false;
  }

  return today >= ramadanPeriod.start && today <= ramadanPeriod.end;
}

// Filter schedule to Lier-only during Ramadan (Hoboken sessions don't take place)
export function adjustScheduleForRamadan<
  T extends { location: string; address: string },
>(scheduleItems: T[]): T[] {
  if (!isRamadan()) {
    return scheduleItems;
  }

  // During Ramadan, only Lier sessions continue (Hoboken sessions are cancelled)
  return scheduleItems.filter((item) => item.location === "Lier");
}
