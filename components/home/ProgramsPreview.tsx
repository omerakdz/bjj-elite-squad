"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { DISCIPLINES } from "@/lib/constants";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";
import { Heading } from "../Shared/Heading";

export function ProgramsPreview() {
    const disciplineColors = {
        blue: "from-blue-600 to-blue-700",
        red: "from-red-600 to-red-700",
        gold: "from-yellow-600 to-yellow-700"
    };

    return (
        <Section className="bg-zinc-950">
            <Container>
                <Heading
                    title="Onze Disciplines"
                    subtitle="Kies je style. Bouw je game."
                    centered
                    className="mb-16"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {DISCIPLINES.map((discipline, index) => (
                        <motion.div
                            key={discipline.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-zinc-700 transition-all duration-300"
                        >
                            {/* Color Accent */}
                            <div
                                className={`absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-gradient-to-r ${disciplineColors[discipline.color as keyof typeof disciplineColors]
                                    }`}
                            />

                            {/* Content */}
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-white mb-2">
                                    {discipline.title}
                                </h3>
                                <p className="text-sm text-gray-400">
                                    {discipline.subtitle}
                                </p>
                            </div>

                            <p className="text-gray-300 mb-6 leading-relaxed">
                                {discipline.description}
                            </p>

                            {/* Features */}
                            <ul className="space-y-2 mb-8">
                                {discipline.features.slice(0, 3).map((feature) => (
                                    <li key={feature} className="flex items-center text-sm text-gray-400">
                                        <div className="w-1.5 h-1.5 bg-red-600 rounded-full mr-3" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            {/* For Who */}
                            <div className="p-4 bg-zinc-800/50 rounded-lg mb-6">
                                <p className="text-xs text-gray-400 mb-1">Voor wie?</p>
                                <p className="text-sm text-gray-300">{discipline.forWho}</p>
                            </div>

                            {/* Link */}
                            <Link
                                href="/programs"
                                className="inline-flex items-center text-red-500 hover:text-red-400 transition-colors group"
                            >
                                <span className="text-sm font-medium">Lees meer</span>
                                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link
                        href="/programs"
                        className="inline-flex items-center bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200"
                    >
                        <span>Alle Disciplines</span>
                        <ArrowRight className="h-5 w-5 ml-2" />
                    </Link>
                </motion.div>
            </Container>
        </Section>
    );
}
