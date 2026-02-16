"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { SCHEDULE } from "@/lib/constants";
import { adjustScheduleForRamadan } from "@/lib/utils";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";
import { Heading } from "../Shared/Heading";

export function SchedulePreview() {
    const today = new Date().getDay();
    const dayNames = ["Zondag", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag"];
    const currentDayName = dayNames[today];

    // Adjust schedule for Ramadan if needed
    const adjustedSchedule = SCHEDULE.map(day => ({
        ...day,
        sessions: adjustScheduleForRamadan(day.sessions)
    }));

    // Filter out days with no sessions and take first 3
    const upcomingDays = adjustedSchedule.filter(day => day.sessions.length > 0).slice(0, 3);

    const getTypeColor = (type: string) => {
        switch (type.toLowerCase()) {
            case "gi":
                return "bg-blue-600/10 text-blue-400 border-blue-600/20";
            case "no-gi":
                return "bg-red-600/10 text-red-400 border-red-600/20";
            case "wrestling":
                return "bg-yellow-600/10 text-yellow-400 border-yellow-600/20";
            default:
                return "bg-gray-600/10 text-gray-400 border-gray-600/20";
        }
    };

    return (
        <Section className="bg-black">
            <Container>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
                    <Heading
                        title="Trainingsschema"
                        subtitle="Train wanneer het jou uitkomt"
                    />
                    <Link
                        href="/schedule"
                        className="inline-flex items-center text-red-500 hover:text-red-400 transition-colors mt-6 md:mt-0"
                    >
                        <Calendar className="h-5 w-5 mr-2" />
                        <span className="font-medium">Volledig Schema</span>
                        <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {upcomingDays.map((day, dayIndex) => (
                        <motion.div
                            key={day.day}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: dayIndex * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                        >
                            {/* Day Header */}
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold text-white">{day.day}</h3>
                                {day.day === currentDayName && (
                                    <span className="px-3 py-1 bg-red-600/20 text-red-400 text-xs font-medium rounded-full border border-red-600/30">
                                        Vandaag
                                    </span>
                                )}
                            </div>

                            {/* Sessions */}
                            <div className="space-y-3">
                                {day.sessions.map((session, sessionIndex) => (
                                    <div
                                        key={sessionIndex}
                                        className="p-4 bg-zinc-800/50 rounded-lg hover:bg-zinc-800 transition-colors"
                                    >
                                        {/* Time */}
                                        <div className="flex items-center text-gray-400 text-sm mb-2">
                                            <Clock className="h-4 w-4 mr-2" />
                                            {session.time}
                                        </div>

                                        {/* Type & Level */}
                                        <div className="flex items-center gap-2 mb-2">
                                            <span
                                                className={`px-2 py-1 text-xs font-medium rounded border ${getTypeColor(
                                                    session.type
                                                )}`}
                                            >
                                                {session.type}
                                            </span>
                                            <span className="px-2 py-1 text-xs text-gray-400 bg-zinc-700/50 rounded">
                                                {session.level}
                                            </span>
                                        </div>

                                        {/* Location */}
                                        <p className="text-sm text-gray-500">
                                            Locatie: <span className="text-gray-400">{session.location}</span>
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Info Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mt-12 p-6 bg-gradient-to-r from-red-600/10 to-red-700/10 border border-red-600/20 rounded-xl"
                >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div>
                            <h4 className="text-white font-semibold mb-2">
                                Niet zeker welke training voor jou is?
                            </h4>
                            <p className="text-gray-400 text-sm">
                                Kom langs voor een gratis proefles en ervaar het zelf. Onze coaches helpen je op weg.
                            </p>
                        </div>
                        <Link
                            href="/contact"
                            className="mt-4 md:mt-0 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105 text-center whitespace-nowrap"
                        >
                            Plan Proefles
                        </Link>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
