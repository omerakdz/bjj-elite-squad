"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Shield, Target, Users } from "lucide-react";
import { useRef } from "react";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";

export function AboutPreview() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax effect for the image
    const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

    const features = [
        {
            icon: Shield,
            title: "Veilige Omgeving",
            description: "Train in een respectvolle, professionele omgeving waar veiligheid voorop staat."
        },
        {
            icon: Target,
            title: "Doelgericht Trainen",
            description: "Gestructureerde lessen met duidelijke progressie en persoonlijke aandacht."
        },
        {
            icon: Users,
            title: "Hechte Community",
            description: "Word onderdeel van een team dat elkaar ondersteunt en samen groeit."
        }
    ];

    return (
        <Section className="bg-black overflow-hidden">
            <Container>
                <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image Side with Parallax */}
                    <motion.div 
                        className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden order-2 lg:order-1"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        {/* Image Container with Parallax */}
                        <motion.div 
                            className="absolute inset-0"
                            style={{ y: imageY, scale: imageScale }}
                        >
                            <img
                                src="/images/group-photos/group1.jpeg"
                                alt="BJJ Elite Squad Training"
                                className="w-full h-[120%] object-cover"
                            />
                        </motion.div>
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
                        
                        {/* Floating Badge */}
                        <motion.div 
                            className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-4"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <span className="text-white font-bold text-xl">5+</span>
                                </div>
                                <div>
                                    <p className="text-white font-semibold">Jaar Actief</p>
                                    <p className="text-gray-400 text-sm">Ervaren coaches & bewezen methodes</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            {/* Section Label */}
                            <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
                                <div className="w-2 h-2 bg-red-600 rounded-full" />
                                <span className="text-red-500 text-sm font-medium">Over Ons</span>
                            </div>

                            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                                Meer dan alleen een 
                                <span className="text-red-500"> vechtsportschool</span>
                            </h2>

                            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                                BJJ Elite Squad is opgericht met een duidelijke missie: hoogwaardige 
                                Brazilian Jiu-Jitsu training toegankelijk maken voor iedereen in Lier 
                                en omgeving. Of je nu wilt leren zelfverdedigen, competitief wilt worden, 
                                of simpelweg fit wilt blijven - wij begeleiden je bij elke stap.
                            </p>
                        </motion.div>

                        {/* Features */}
                        <div className="space-y-6 mb-10">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <motion.div
                                        key={feature.title}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.15, duration: 0.5 }}
                                        viewport={{ once: true }}
                                        className="flex gap-4"
                                    >
                                        <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <Icon className="h-5 w-5 text-red-500" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                                            <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 group"
                            >
                                <span>Leer ons kennen</span>
                                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
