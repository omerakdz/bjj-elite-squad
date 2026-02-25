"use client";

import { motion } from "motion/react";
import { Instagram, Trophy, Users, Calendar, Award, Image as ImageIcon, Video } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";

export function Testimonials() {
    const instagramHandle = SITE_CONFIG.contact.instagram;
    const instagramUrl = `https://instagram.com/${instagramHandle.replace('@', '')}`;

    const highlights = [
        { icon: Trophy, text: "Toernooi successen", color: "text-yellow-500" },
        { icon: Award, text: "Belt promoties", color: "text-blue-500" },
        { icon: Users, text: "Training highlights", color: "text-red-500" },
        { icon: Video, text: "Technique tips", color: "text-purple-500" },
        { icon: ImageIcon, text: "Team momenten", color: "text-green-500" },
        { icon: Calendar, text: "Evenementen", color: "text-pink-500" },
    ];

    return (
        <Section className="bg-zinc-950">
            <Container>
                {/* Main CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 rounded-2xl mb-6 shadow-lg shadow-pink-500/20">
                        <Instagram className="h-10 w-10 text-white" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Volg Ons Op Instagram
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
                        Blijf op de hoogte van de laatste trainingen, successen, technieken en
                        teamgebeuren. Ontdek wat BJJ Elite Squad te bieden heeft!
                    </p>

                    <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:via-pink-700 hover:to-red-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-105"
                    >
                        <Instagram className="h-6 w-6" />
                        <span className="text-lg">Volg {instagramHandle}</span>
                    </a>
                </motion.div>

                {/* What to Expect Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h3 className="text-2xl font-bold text-white text-center mb-8">
                        Wat je kunt verwachten
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {highlights.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1, duration: 0.4 }}
                                    viewport={{ once: true }}
                                    className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center hover:border-pink-600/50 transition-all duration-300 group"
                                >
                                    <Icon className={`h-8 w-8 ${item.color} mx-auto mb-3 group-hover:scale-110 transition-transform`} />
                                    <p className="text-sm text-gray-300 font-medium">{item.text}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Stats Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center hover:border-yellow-500/50 transition-all">
                        <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                        <div className="text-4xl font-bold text-white mb-2">50+</div>
                        <div className="text-sm text-gray-400">Toernooi Medailles</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center hover:border-blue-500/50 transition-all">
                        <Award className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                        <div className="text-4xl font-bold text-white mb-2">20+</div>
                        <div className="text-sm text-gray-400">Belt Promoties dit jaar</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center hover:border-red-500/50 transition-all">
                        <Users className="h-8 w-8 text-red-500 mx-auto mb-3" />
                        <div className="text-4xl font-bold text-white mb-2">30+</div>
                        <div className="text-sm text-gray-400">Actieve Leden</div>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
