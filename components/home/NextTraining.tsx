"use client";

import Link from "next/link";
import { SCHEDULE } from "@/lib/constants";
import { useNow } from "@/hooks/useNow";

const MINUTE = 60_000;

function findNext(now: number) {
    for (let offset = 0; offset <= 7; offset++) {
        const date = new Date(now);
        date.setDate(date.getDate() + offset);
        // SCHEDULE starts on Monday, getDay() on Sunday.
        const { day, sessions } = SCHEDULE[(date.getDay() + 6) % 7];

        const upcoming = sessions
            .map((session) => {
                const [hours, minutes] = session.time.split(" - ")[0].split(":").map(Number);
                return { ...session, start: new Date(date).setHours(hours, minutes, 0, 0) };
            })
            .filter((session) => session.start > now)
            .sort((a, b) => a.start - b.start);

        if (upcoming.length > 0) {
            const { start, time } = upcoming[0];
            return {
                start,
                day: offset === 0 ? "Vandaag" : offset === 1 ? "Morgen" : day,
                time: time.split(" - ")[0],
                types: upcoming.filter((s) => s.start === start).map((s) => s.type),
            };
        }
    }
    return null;
}

function formatWait(ms: number) {
    const total = Math.round(ms / MINUTE);
    const days = Math.floor(total / 1440);
    const hours = Math.floor((total % 1440) / 60);
    const minutes = total % 60;

    if (days > 0) return `${days} ${days === 1 ? "dag" : "dagen"} en ${hours} uur`;
    if (hours > 0) return `${hours} uur en ${minutes} min`;
    return `${minutes} min`;
}

/** Live: the first session from now, with the time left until it starts. */
export function NextTraining() {
    const now = useNow();
    const next = now === null ? null : findNext(now);

    return (
        <Link href="/schedule" className="block min-h-20 border-l-[12px] border-belt pl-5">
            {next && now !== null && (
                <>
                    <span className="block text-white/80">
                        Volgende training over {formatWait(next.start - now)}
                    </span>
                    <span className="display mt-2 block text-3xl md:text-4xl">
                        {next.day} {next.time}
                    </span>
                    <span className="mt-1 block font-semibold">{next.types.join(" of ")}</span>
                </>
            )}
        </Link>
    );
}
