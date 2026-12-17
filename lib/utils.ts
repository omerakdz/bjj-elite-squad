import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BELT_COLORS: Record<string, { hex: string; short: string; long: string }> = {
  white: { hex: "#ffffff", short: "Wit", long: "witte" },
  grey: { hex: "#8f9296", short: "Grijs", long: "grijze" },
  yellow: { hex: "#f2c400", short: "Geel", long: "gele" },
  orange: { hex: "#ea6a12", short: "Oranje", long: "oranje" },
  green: { hex: "#1d7a3c", short: "Groen", long: "groene" },
  blue: { hex: "#1b4fb0", short: "Blauw", long: "blauwe" },
  purple: { hex: "#5b2a86", short: "Paars", long: "paarse" },
  brown: { hex: "#5f3518", short: "Bruin", long: "bruine" },
  black: { hex: "#131313", short: "Zwart", long: "zwarte" },
};

/**
 * Turns a stored belt name ("Blue Belt", "Grey-White Belt") into what is needed
 * to draw it. Two-colour kids belts have the second colour as a centre stripe.
 */
export function getBelt(belt: string) {
  const [base, second] = belt
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((word) => word in BELT_COLORS)
    .map((word) => BELT_COLORS[word]);

  if (!base) {
    return { color: "#ffffff", stripe: undefined, bar: "#131313", label: belt };
  }

  const name = second
    ? `${base.short}-${second.long}`
    : base.long.charAt(0).toUpperCase() + base.long.slice(1);

  return {
    color: base.hex,
    stripe: second?.hex,
    bar: base === BELT_COLORS.black ? "#c8102e" : "#131313",
    label: `${name} band`,
  };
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

// During Ramadan only the sessions in Mortsel take place
export function adjustScheduleForRamadan<
  T extends { location: string; address: string },
>(scheduleItems: T[]): T[] {
  if (!isRamadan()) {
    return scheduleItems;
  }

  return scheduleItems.filter((item) => item.location === "Mortsel");
}
