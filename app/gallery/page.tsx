"use client";

import { motion } from "motion/react";
import { GALLERY_IMAGES } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { Camera, Trophy, Users } from "lucide-react";
import { useState } from "react";

export default function GalleryPage() {
    const [filter, setFilter] = useState<"all" | "competition" | "training">("all");

    const filteredImages = filter === "all"
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter(img => img.category === filter);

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
                            <Camera className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                Onze Momenten
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Galerij
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Bekijk foto's van onze trainingen, competities en team events.
                            Dit is BJJ Elite Squad in actie.
                        </p>
                    </motion.div>
                </Container>
            </Section>

            {/* Filter Buttons */}
            <Section className="bg-zinc-950 pb-0">
                <Container>
                    <div className="flex justify-center gap-4 mb-8">
                        <button
                            onClick={() => setFilter("all")}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${filter === "all"
                                ? "bg-red-600 text-white"
                                : "bg-zinc-900 text-gray-400 hover:bg-zinc-800"
                                }`}
                        >
                            Alles
                        </button>
                        <button
                            onClick={() => setFilter("competition")}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 ${filter === "competition"
                                ? "bg-red-600 text-white"
                                : "bg-zinc-900 text-gray-400 hover:bg-zinc-800"
                                }`}
                        >
                            <Trophy className="h-4 w-4" />
                            Competities
                        </button>
                        <button
                            onClick={() => setFilter("training")}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 ${filter === "training"
                                ? "bg-red-600 text-white"
                                : "bg-zinc-900 text-gray-400 hover:bg-zinc-800"
                                }`}
                        >
                            <Users className="h-4 w-4" />
                            Trainingen
                        </button>
                    </div>
                </Container>
            </Section>

            {/* Gallery Grid */}
            <Section className="bg-zinc-950">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredImages.map((image, index) => (
                            <motion.div
                                key={image.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="group relative bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-red-600/50 transition-all duration-300"
                            >
                                {/* Image Placeholder */}
                                <div className="relative h-80 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                                    {/* Actual Image */}
                                    <img
                                        src={image.image}
                                        alt={image.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                    {/* Category Badge */}
                                    <div className="absolute top-4 right-4">
                                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${image.category === "competition"
                                            ? "bg-yellow-600 text-white"
                                            : "bg-red-600 text-white"
                                            }`}>
                                            {image.category === "competition" ? "Competitie" : "Training"}
                                        </div>
                                    </div>

                                    {/* Content Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <h3 className="text-xl font-bold text-white mb-2">
                                            {image.title}
                                        </h3>
                                        <p className="text-gray-300 text-sm">
                                            {image.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* CTA Section */}
            <Section className="bg-black">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Word deel van onze story
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Jouw foto kan hier staan. Train met ons en word onderdeel van de
                            BJJ Elite Squad familie.
                        </p>
                        <a
                            href="/contact"
                            className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                        >
                            Start je gratis proefles
                        </a>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}
