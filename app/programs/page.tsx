"use client";

import { motion } from "motion/react";
import { DISCIPLINES } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { ProgramCard } from "@/components/ProgramCard";
import { Target, Users, Trophy } from "lucide-react";

export default function ProgramsPage() {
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
                            <Target className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                Kies je discipline
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Onze Disciplines
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Gi, No-Gi of Wrestling - elke discipline heeft zijn eigen charme.
                            Combineer ze of focus op één. Jij bepaalt je eigen journey.
                        </p>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mt-12">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-2">3</div>
                                <div className="text-sm text-gray-400">Disciplines</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-2">30+</div>
                                <div className="text-sm text-gray-400">Uur per week</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-2">∞</div>
                                <div className="text-sm text-gray-400">Mogelijkheden</div>
                            </div>
                        </div>
                    </motion.div>
                </Container>
            </Section>

            {/* Programs Grid */}
            <Section className="bg-zinc-950">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                        {DISCIPLINES.map((discipline, index) => (
                            <motion.div
                                key={discipline.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <ProgramCard
                                    title={discipline.title}
                                    subtitle={discipline.subtitle}
                                    description={discipline.description}
                                    features={discipline.features}
                                    forWho={discipline.forWho}
                                    color={discipline.color}
                                    index={index}
                                />
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Why Join Section */}
            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Waarom BJJ Elite Squad?"
                        subtitle="Wat ons anders maakt"
                        centered
                        className="mb-16"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Users className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Ervaren Coaches
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Train met black belts en competitie-fighters. Onze coaches hebben internationale ervaring en weten hoe je snel progressie maakt.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Target className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Flexibel Trainen
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                30+ trainingsuren per week. Train wanneer het jou uitkomt. Ochtend, middag of avond - wij zijn er.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Trophy className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Competitie Ready
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Of je nu voor fun traint of competities wilt doen - wij bereiden je voor op jouw doelen. Elk niveau is welkom.
                            </p>
                        </motion.div>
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
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Klaar om te starten?
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Probeer een gratis proefles en ervaar zelf waarom onze members zo enthousiast zijn.
                        </p>
                        <a
                            href="/contact"
                            className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                        >
                            Plan je gratis proefles
                        </a>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}
