"use client";

import { motion } from "motion/react";
import { FIGHTERS } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { Trophy, Scale, Award, Target, ChevronLeft, ChevronRight } from "lucide-react";
import { getBeltColor } from "@/lib/utils";
import { useState } from "react";

export default function FightersPage() {
    const [category, setCategory] = useState<"kids" | "adults">("adults");
    const [kidsPage, setKidsPage] = useState(0);
    const [adultsPage, setAdultsPage] = useState(0);
    const FIGHTERS_PER_PAGE = 6;

    // Filter fighters by age
    const kidsFighters = FIGHTERS.filter((f) => f.age < 13);
    const adultFighters = FIGHTERS.filter((f) => f.age >= 13);

    // Pagination logic
    const getTotalPages = (fighters: typeof FIGHTERS) =>
        Math.ceil(fighters.length / FIGHTERS_PER_PAGE);
    const getPaginatedFighters = (fighters: typeof FIGHTERS, page: number) =>
        fighters.slice(page * FIGHTERS_PER_PAGE, (page + 1) * FIGHTERS_PER_PAGE);

    const kidsTotalPages = getTotalPages(kidsFighters);
    const adultsTotalPages = getTotalPages(adultFighters);
    const paginatedKids = getPaginatedFighters(kidsFighters, kidsPage);
    const paginatedAdults = getPaginatedFighters(adultFighters, adultsPage);

    // Get current category data
    const currentFighters = category === "kids" ? paginatedKids : paginatedAdults;
    const currentPage = category === "kids" ? kidsPage : adultsPage;
    const currentTotalPages = category === "kids" ? kidsTotalPages : adultsTotalPages;
    const setCurrentPage = category === "kids" ? setKidsPage : setAdultsPage;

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
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-white mb-1">30+</div>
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
                            <div className="text-3xl font-bold text-white mb-1">70+</div>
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
                            <div className="text-3xl font-bold text-white mb-1">20+</div>
                            <div className="text-sm text-gray-400">Toernooien</div>
                        </motion.div>


                    </div>
                </Container>
            </Section>

            {/* Fighters Grid */}
            <Section className="bg-black">
                <Container>
                    {/* Category Selector */}
                    <div className="flex justify-center mb-8 md:mb-12">
                        <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                            <button
                                onClick={() => setCategory("adults")}
                                className={`px-4 md:px-8 py-2 md:py-3 rounded-lg text-sm md:text-base font-semibold transition-all duration-200 ${category === "adults"
                                    ? "bg-red-600 text-white shadow-lg"
                                    : "text-gray-400 hover:text-white"
                                    }`}
                            >
                                Volwassenen (13+)
                            </button>
                            <button
                                onClick={() => setCategory("kids")}
                                className={`px-4 md:px-8 py-2 md:py-3 rounded-lg text-sm md:text-base font-semibold transition-all duration-200 ${category === "kids"
                                    ? "bg-red-600 text-white shadow-lg"
                                    : "text-gray-400 hover:text-white"
                                    }`}
                            >
                                Kids (13-)
                            </button>
                        </div>
                    </div>

                    {/* Section Title */}
                    <Heading
                        title={category === "kids" ? "Jonge Kampioenen (13-)" : "Elite Vechters (13+)"}
                        subtitle={category === "kids" ? "Onze toekomstige sterren" : "Onze competitie warriors"}
                        centered
                        className="mb-8 md:mb-12"
                    />

                    {/* Fighters Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                        {currentFighters.map((fighter, index) => (
                            <FighterCard key={fighter.id} fighter={fighter} index={index} />
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    {currentTotalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 md:gap-4 mt-8 md:mt-12">
                            <button
                                onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                                disabled={currentPage === 0}
                                className="p-2 md:p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-red-600/50 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-zinc-800 transition-all duration-200"
                            >
                                <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-white" />
                            </button>

                            <div className="flex items-center gap-2">
                                {Array.from({ length: currentTotalPages }).map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentPage(i)}
                                        className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-200 ${i === currentPage
                                            ? "bg-red-600 w-6 md:w-8"
                                            : "bg-zinc-700 hover:bg-zinc-600"
                                            }`}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={() => setCurrentPage((p) => Math.min(currentTotalPages - 1, p + 1))}
                                disabled={currentPage === currentTotalPages - 1}
                                className="p-2 md:p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-red-600/50 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-zinc-800 transition-all duration-200"
                            >
                                <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-white" />
                            </button>
                        </div>
                    )}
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

// Fighter Card Component
interface FighterCardProps {
    fighter: typeof FIGHTERS[0];
    index: number;
}

function FighterCard({ fighter, index }: FighterCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="group bg-zinc-900 border border-zinc-800 rounded-xl md:rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/10"
        >
            {/* Fighter Image */}
            <div className="relative h-48 md:h-80 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center pt-4 md:pt-12">
                    <div className="w-28 h-28 md:w-48 md:h-48 bg-gradient-to-br from-red-600 to-red-700 rounded-full overflow-hidden border-2 md:border-4 border-red-600 flex items-center justify-center">
                        <img
                            src={fighter.image}
                            alt={fighter.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Belt Badge */}
                <div className={`absolute top-2 right-2 md:top-4 md:right-4 ${getBeltColor(fighter.belt)} backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-md md:rounded-lg border border-white/10`}>
                    <p className="text-xs md:text-sm font-semibold text-white">{fighter.belt}</p>
                </div>
            </div>

            {/* Fighter Info */}
            <div className="p-3 md:p-6">
                <h3 className="text-base md:text-2xl font-bold text-white mb-2 truncate">
                    {fighter.name}
                </h3>

                <div className="space-y-2 md:space-y-3">
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Leeftijd</span>
                        <span className="text-white font-semibold">{fighter.age} jr</span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Gewicht</span>
                        <span className="text-white font-semibold">{fighter.weightClass}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Specialiteit</span>
                        <span className="text-red-500 font-semibold">{fighter.specialty}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
