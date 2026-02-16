"use client";

import { SCHEDULE } from "@/lib/constants";
import { adjustScheduleForRamadan } from "@/lib/utils";
import { Clock, MapPin } from "lucide-react";

interface ScheduleTableProps {
    compact?: boolean;
}

export function ScheduleTable({ compact = false }: ScheduleTableProps) {
    const getTypeColor = (type: string) => {
        switch (type.toLowerCase()) {
            case "gi":
                return {
                    bg: "bg-blue-600/20",
                    text: "text-blue-400",
                    border: "border-blue-600/30"
                };
            case "no-gi":
                return {
                    bg: "bg-red-600/20",
                    text: "text-red-400",
                    border: "border-red-600/30"
                };
            case "wrestling":
                return {
                    bg: "bg-yellow-600/20",
                    text: "text-yellow-400",
                    border: "border-yellow-600/30"
                };
            case "sparring":
            case "open mat":
                return {
                    bg: "bg-gray-600/20",
                    text: "text-gray-400",
                    border: "border-gray-600/30"
                };
            default:
                return {
                    bg: "bg-gray-600/20",
                    text: "text-gray-400",
                    border: "border-gray-600/30"
                };
        }
    };

    const today = new Date().getDay();
    const dayNames = ["Zondag", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag"];
    const currentDayName = dayNames[today];

    // Adjust schedule for Ramadan if needed
    const adjustedSchedule = SCHEDULE.map(day => ({
        ...day,
        sessions: adjustScheduleForRamadan(day.sessions)
    }));

    return (
        <div className="space-y-6">
            {adjustedSchedule.map((day, dayIndex) => {
                const isToday = day.day === currentDayName;

                // Skip days with no sessions
                if (day.sessions.length === 0) return null;

                return (
                    <div
                        key={day.day}
                        className={`bg-zinc-900 border rounded-xl overflow-hidden transition-all duration-300 ${isToday
                            ? "border-red-600/50 ring-2 ring-red-600/20"
                            : "border-zinc-800 hover:border-zinc-700"
                            }`}
                    >
                        {/* Day Header */}
                        <div className={`p-4 flex items-center justify-between ${isToday ? "bg-red-600/10" : "bg-zinc-800/50"
                            }`}>
                            <h3 className="text-xl font-bold text-white flex items-center">
                                {day.day}
                                {isToday && (
                                    <span className="ml-3 px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-full">
                                        Vandaag
                                    </span>
                                )}
                            </h3>
                            <span className="text-sm text-gray-400">
                                {day.sessions.length} {day.sessions.length === 1 ? "sessie" : "sessies"}
                            </span>
                        </div>

                        {/* Sessions */}
                        <div className={compact ? "p-4 space-y-3" : "divide-y divide-zinc-800"}>
                            {day.sessions.map((session, sessionIndex) => {
                                const colors = getTypeColor(session.type);

                                return (
                                    <div
                                        key={sessionIndex}
                                        className={`${compact
                                            ? "p-4 bg-zinc-800/30 rounded-lg hover:bg-zinc-800/50"
                                            : "p-5 hover:bg-zinc-800/30"
                                            } transition-colors`}
                                    >
                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                            {/* Time */}
                                            <div className="flex items-center min-w-[160px]">
                                                <Clock className="h-5 w-5 text-gray-400 mr-3" />
                                                <span className="text-white font-medium">{session.time}</span>
                                            </div>

                                            {/* Type & Level */}
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span
                                                    className={`px-3 py-1.5 text-sm font-semibold rounded-lg border ${colors.bg} ${colors.text} ${colors.border}`}
                                                >
                                                    {session.type}
                                                </span>
                                                <span className="px-3 py-1.5 text-sm text-gray-300 bg-zinc-700/50 rounded-lg">
                                                    {session.level}
                                                </span>
                                            </div>

                                            {/* Location */}
                                            <div className="flex flex-col text-gray-400 min-w-[200px]">
                                                <div className="flex items-center">
                                                    <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                                                    <div className="text-sm">
                                                        <span className="text-gray-300 font-medium">{session.location}</span>
                                                    </div>
                                                </div>
                                                <span className="text-xs text-gray-500 ml-6">{session.address}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
