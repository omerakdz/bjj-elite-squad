"use client";

import { motion } from "motion/react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { ScheduleTable } from "@/components/ScheduleTable";
import { RamadanBanner } from "@/components/Shared/RamadanBanner";
import { Calendar, Clock, Info } from "lucide-react";

export default function SchedulePage() {
    return (
        <div className="pt-20">
            {/* Ramadan Banner */}
            <RamadanBanner />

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
                            <Calendar className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                2 locaties • Lier & Hoboken
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Trainingsschema
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Train op 2 locaties in Antwerpen. Gi, No-Gi, Kids training en Open Mat sessies.
                            Flexibele schema voor alle niveaus.
                        </p>
                    </motion.div>
                </Container>
            </Section>

            {/* Legend */}
            <Section className="bg-zinc-950 py-8">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                    >
                        <div className="flex items-start space-x-3 mb-4">
                            <Info className="h-5 w-5 text-red-500 mt-0.5" />
                            <div>
                                <h3 className="text-white font-semibold mb-2">Legenda</h3>
                                <div className="flex flex-wrap gap-4 text-sm">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-blue-600 rounded-sm"></div>
                                        <span className="text-gray-400">Gi Jiu-Jitsu</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-red-600 rounded-sm"></div>
                                        <span className="text-gray-400">No-Gi Jiu-Jitsu</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-yellow-600 rounded-sm"></div>
                                        <span className="text-gray-400">Wrestling</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-gray-600 rounded-sm"></div>
                                        <span className="text-gray-400">Open Mat / Sparring</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </Container>
            </Section>

            {/* Schedule Table */}
            <Section className="bg-zinc-950">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        <ScheduleTable />
                    </motion.div>
                </Container>
            </Section>

            {/* Info Cards */}
            <Section className="bg-black">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                        >
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mb-4">
                                <Clock className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="text-white font-bold mb-2">Flexibele Tijden</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Train 's ochtends vroeg, tijdens lunch of 's avonds. Wij passen ons aan jouw schema aan.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                        >
                            <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center mb-4">
                                <Info className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="text-white font-bold mb-2">Alle Niveaus</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Speciale beginnerslessen en all-level classes. Iedereen traint op eigen tempo.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                        >
                            <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-lg flex items-center justify-center mb-4">
                                <Calendar className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="text-white font-bold mb-2">Open Mat</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Vrijdag en zaterdag open mat voor rolling, drilling en techniek verfijning.
                            </p>
                        </motion.div>
                    </div>
                </Container>
            </Section>

            {/* CTA */}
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
                            Kom langs voor een gratis proefles
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Ervaar zelf hoe een training eruit ziet. Kies een tijdstip dat jou uitkomt.
                        </p>
                        <a
                            href="/contact"
                            className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                        >
                            Plan je proefles
                        </a>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}
