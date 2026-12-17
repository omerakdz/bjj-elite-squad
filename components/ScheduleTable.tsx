"use client";

import { useState } from "react";
import { SCHEDULE } from "@/lib/constants";
import { adjustScheduleForRamadan } from "@/lib/utils";
import { useToday } from "@/hooks/useNow";

const DAY_NAMES = [
    "Zondag",
    "Maandag",
    "Dinsdag",
    "Woensdag",
    "Donderdag",
    "Vrijdag",
    "Zaterdag",
];

const FILTERS = ["Gi", "No-Gi", "Wrestling", "Boxing", "MMA"];

/** The week as a fight card. Picking a discipline dims everything else. */
export function ScheduleTable() {
    const today = useToday();
    const [filter, setFilter] = useState<string | null>(null);

    return (
        <div>
            <div role="group" aria-label="Filter op discipline" className="flex flex-wrap gap-2">
                {[null, ...FILTERS].map((name) => (
                    <button
                        key={name ?? "alles"}
                        onClick={() => setFilter(name)}
                        aria-pressed={filter === name}
                        className="min-h-11 cursor-pointer border border-white/40 px-4 font-bold transition-colors hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
                    >
                        {name ?? "Alles"}
                    </button>
                ))}
            </div>

            <ol className="mt-8 border-t border-line">
                {SCHEDULE.map((day) => {
                    const isToday = today !== null && day.day === DAY_NAMES[today];
                    const sessions =
                        today === null ? day.sessions : adjustScheduleForRamadan(day.sessions);
                    const isRestDay = sessions.length === 0;

                    return (
                        <li
                            key={day.day}
                            className="grid border-b border-line md:grid-cols-[minmax(0,5fr)_minmax(0,12fr)]"
                        >
                            <h3
                                className={`display flex items-start gap-x-4 gap-y-2 pt-5 md:flex-col text-[2.5rem] sm:text-5xl md:pb-5 lg:text-7xl ${
                                    isRestDay ? "pb-5 text-white/45" : ""
                                }`}
                            >
                                {day.day}
                                {isToday && (
                                    <span className="bg-belt px-2 py-1 font-sans text-sm leading-none font-bold tracking-normal text-white normal-case [font-stretch:100%]">
                                        Vandaag
                                    </span>
                                )}
                            </h3>

                            {isRestDay ? (
                                <p className="hidden self-center text-white/60 md:block">Rustdag</p>
                            ) : (
                                <ul className="divide-y divide-line pb-3 md:pb-0">
                                    {sessions.map((session) => {
                                        const dimmed =
                                            filter !== null && !session.tags.includes(filter);
                                        return (
                                            <li
                                                key={session.time + session.type}
                                                className={`session grid grid-cols-[7.5rem_1fr] items-baseline gap-x-4 py-4 transition-[opacity,padding] duration-300 hover:px-4 sm:grid-cols-[11rem_1fr_auto] lg:py-6 ${
                                                    dimmed ? "opacity-25" : ""
                                                }`}
                                            >
                                                <p className="text-lg font-bold tabular-nums lg:text-xl">
                                                    {session.time.replace(" - ", "–")}
                                                </p>
                                                <p className="display text-3xl lg:text-5xl">
                                                    {session.type}
                                                </p>
                                                <p className="hidden text-white/75 sm:block">
                                                    {session.level}
                                                </p>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
