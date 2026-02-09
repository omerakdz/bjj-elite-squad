"use client";

import { motion } from "motion/react";
import { Trophy, Award, Users, Calendar } from "lucide-react";
import { RECENT_ACHIEVEMENTS } from "@/lib/constants";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";
import { Heading } from "../Shared/Heading";

export function Testimonials() {
    const getIcon = (iconName: string) => {
        switch (iconName) {
            case "trophy":
                return Trophy;
            case "award":
                return Award;
            case "users":
                return Users;
            default:
                return Trophy;
        }
    };

    const getColor = (type: string) => {
        switch (type) {
            case "competition":
                return "from-yellow-600 to-yellow-700";
            case "promotion":
                return "from-blue-600 to-blue-700";
            case "milestone":
                return "from-red-600 to-red-700";
            default:
                return "from-red-600 to-red-700";
        }
    };

    return (
        <Section className="bg-zinc-950">
            <Container>
                <Heading
                    title="Recente Successen"
                    subtitle="De prestaties van ons team"
                    centered
                    className="mb-16"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {RECENT_ACHIEVEMENTS.map((achievement, index) => {
                        const Icon = getIcon(achievement.icon);
                        const colorClass = getColor(achievement.type);

                        return (
                            <motion.div
                                key={achievement.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="relative bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-red-600/50 transition-all duration-300 group"
                            >
                                {/* Icon */}
                                <div className={`w-12 h-12 bg-gradient-to-br ${colorClass} rounded-lg flex items-center justify-center mb-4`}>
                                    <Icon className="h-6 w-6 text-white" />
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-500 transition-colors">
                                    {achievement.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                    {achievement.description}
                                </p>

                                {/* Date */}
                                <div className="flex items-center text-xs text-gray-500">
                                    <Calendar className="h-3 w-3 mr-1" />
                                    {achievement.date}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Stats Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
                        <div className="text-3xl font-bold text-yellow-500 mb-1">50+</div>
                        <div className="text-sm text-gray-400">Toernooi Medailles</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
                        <div className="text-3xl font-bold text-blue-500 mb-1">20+</div>
                        <div className="text-sm text-gray-400">Belt Promoties dit jaar</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
                        <div className="text-3xl font-bold text-red-500 mb-1">100+</div>
                        <div className="text-sm text-gray-400">Actieve Leden</div>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
