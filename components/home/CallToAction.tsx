"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";
import { useRef } from "react";

export function CallToAction() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

    return (
        <Section ref={containerRef} className="bg-black overflow-hidden">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    style={{ scale }}
                    className="relative overflow-hidden rounded-3xl"
                >
                    {/* Background Image with Parallax */}
                    <motion.div 
                        className="absolute inset-0"
                        style={{ y: backgroundY }}
                    >
                        <img
                            src="/images/group-photos/group2.jpeg"
                            alt="BJJ Training"
                            className="w-full h-[150%] object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600/95 via-red-700/90 to-red-900/95" />
                    </motion.div>
                    
                    {/* Content Container */}
                    <div className="relative z-10 p-12 md:p-20 max-w-3xl mx-auto text-center">
                        {/* Badge */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-5 py-2.5 mb-8"
                        >
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            <span className="text-white text-sm font-medium">
                                Beperkte plekken beschikbaar
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-bold text-white mb-6"
                        >
                            Klaar om te beginnen?
                        </motion.h2>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-xl text-white/90 mb-10"
                        >
                            Start vandaag nog met een gratis proefles. Geen ervaring nodig, alleen motivatie.
                        </motion.p>

                        {/* Benefits */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex flex-wrap justify-center gap-6 mb-12"
                        >
                            {[
                                "Gratis eerste les",
                                "Geen contracten",
                                "Alle niveaus welkom"
                            ].map((benefit) => (
                                <div
                                    key={benefit}
                                    className="flex items-center gap-2 text-white/90 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
                                >
                                    <CheckCircle className="h-4 w-4 flex-shrink-0" />
                                    <span className="text-sm font-medium">{benefit}</span>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link
                                href="/contact"
                                className="group bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-2xl shadow-black/30"
                            >
                                <span>Plan je gratis proefles</span>
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Link>

                            <Link
                                href="/membership"
                                className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/50 hover:border-white text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center gap-2"
                            >
                                <span>Bekijk Prijzen</span>
                            </Link>
                        </motion.div>

                        {/* Trust Badge */}
                        <motion.p 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="mt-10 text-white/60 text-sm"
                        >
                            Meer dan 40 tevreden members | 15+ jaar ervaring | Professionele coaches
                        </motion.p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-32 -right-32 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                </motion.div>
            </Container>
        </Section>
    );
}
