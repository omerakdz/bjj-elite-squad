"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { DISCIPLINES } from "@/lib/constants";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";
import { Heading } from "../Shared/Heading";
import { useRef } from "react";

export function ProgramsPreview() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

    const disciplineColors = {
        blue: "from-blue-600 to-blue-700",
        red: "from-red-600 to-red-700",
        gold: "from-yellow-600 to-yellow-700"
    };

    const disciplineGlows = {
        blue: "hover:shadow-blue-500/20",
        red: "hover:shadow-red-500/20",
        gold: "hover:shadow-yellow-500/20"
    };

    return (
        <Section ref={sectionRef} className="bg-zinc-950 relative overflow-hidden">
            {/* Subtle animated background */}
            <motion.div 
                className="absolute inset-0 opacity-30"
                style={{ y: backgroundY }}
            >
                <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
            </motion.div>

            <Container className="relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <Heading
                        title="Onze Disciplines"
                        subtitle="Kies je style. Bouw je game."
                        centered
                        className="mb-16"
                    />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {DISCIPLINES.map((discipline, index) => (
                        <motion.div
                            key={discipline.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                            className={`group relative bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 hover:border-zinc-600 transition-all duration-500 hover:shadow-2xl ${disciplineGlows[discipline.color as keyof typeof disciplineGlows]}`}
                        >
                            {/* Color Accent - Animated */}
                            <div
                                className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r ${disciplineColors[discipline.color as keyof typeof disciplineColors]} group-hover:h-1.5 transition-all duration-300`}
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
