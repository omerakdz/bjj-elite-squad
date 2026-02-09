"use client";

import { motion } from "motion/react";
import { FIGHTERS } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { Trophy, Scale, Award, Target } from "lucide-react";

export default function FightersPage() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <Section className="bg-gradient-to-br from-black via-zinc-950 to-black">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
                            <Trophy className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                Onze Champions
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Onze Vechters
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Meet de competitie vechters van BJJ Elite Squad. Van lokale toernooien
                            tot internationale kampioenschappen - dit zijn onze warriors.
                        </p>
                    </motion.div>
                </Container>
            </Section>

            {/* Stats Section */}
            <Section className="bg-zinc-950">
                <Container>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-white mb-1">25+</div>
                            <div className="text-sm text-gray-400">Actieve Vechters</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <Award className="h-8 w-8 text-red-500 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-white mb-1">50+</div>
                            <div className="text-sm text-gray-400">Medailles</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <Target className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-white mb-1">15+</div>
                            <div className="text-sm text-gray-400">Toernooien</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <Scale className="h-8 w-8 text-green-500 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-white mb-1">75%</div>
                            <div className="text-sm text-gray-400">Win Ratio</div>
                        </motion.div>
                    </div>
                </Container>
            </Section>

            {/* Fighters Grid */}
            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Competitie Team"
                        subtitle="Onze actieve vechters"
                        centered
                        className="mb-12"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {FIGHTERS.map((fighter, index) => (
                            <motion.div
                                key={fighter.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/10"
                            >
                                {/* Fighter Image Placeholder */}
                                <div className="relative h-80 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                                    <div className="absolute inset-0 flex items-center justify-center pt-12">
                                        <div className="w-48 h-48 bg-gradient-to-br from-red-600 to-red-700 rounded-full overflow-hidden border-4 border-red-600 flex items-center justify-center">
                                            <img
                                                src={fighter.image}
                                                alt={fighter.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    {/* Belt Badge */}
                                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
                                        <p className="text-sm font-semibold text-white">{fighter.belt}</p>
                                    </div>

                                    {/* Record Badge */}
                                    <div className="absolute top-4 left-4 bg-red-600 px-4 py-2 rounded-lg">
                                        <p className="text-sm font-bold text-white">{fighter.record}</p>
                                    </div>
                                </div>

                                {/* Fighter Info */}
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        {fighter.name}
                                    </h3>

                                    <div className="space-y-3 mb-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-400">Gewichtsklasse</span>
                                            <span className="text-white font-semibold">{fighter.weightClass}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-400">Specialiteit</span>
                                            <span className="text-red-500 font-semibold">{fighter.specialty}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-400">Record (W-L-D)</span>
                                            <span className="text-white font-semibold">{fighter.record}</span>
                                        </div>
                                    </div>

                                    {/* Record Breakdown */}
                                    <div className="pt-4 border-t border-zinc-800">
                                        <div className="grid grid-cols-3 gap-2 text-center">
                                            <div>
                                                <div className="text-2xl font-bold text-green-500">
                                                    {fighter.record.split('-')[0]}
                                                </div>
                                                <div className="text-xs text-gray-400">Wins</div>
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold text-red-500">
                                                    {fighter.record.split('-')[1]}
                                                </div>
                                                <div className="text-xs text-gray-400">Losses</div>
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold text-gray-500">
                                                    {fighter.record.split('-')[2]}
                                                </div>
                                                <div className="text-xs text-gray-400">Draws</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* CTA Section */}
            <Section className="bg-zinc-950">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center"
                    >
                        <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Wil jij ook competitie draaien?
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            We bereiden fighters voor op alle niveaus. Van lokale toernooien
                            tot internationale kampioenschappen - we helpen je om je doelen te bereiken.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/contact"
                                className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                            >
                                Start je competitie journey
                            </a>
                            <a
                                href="/schedule"
                                className="inline-block bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200"
                            >
                                Bekijk trainingsschema
                            </a>
                        </div>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}
