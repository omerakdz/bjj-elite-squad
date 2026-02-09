"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";

export function CallToAction() {
    return (
        <Section className="bg-black">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-12 md:p-16"
                >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />

                    <div className="relative z-10 max-w-3xl mx-auto text-center">
                        {/* Badge */}
                        <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            <span className="text-white text-sm font-medium">
                                Beperkte plekken beschikbaar
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Klaar om te beginnen?
                        </h2>

                        <p className="text-xl text-white/90 mb-8">
                            Start vandaag nog met een gratis proefles. Geen ervaring nodig, alleen motivatie.
                        </p>

                        {/* Benefits */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                            {[
                                "Gratis eerste les",
                                "Geen contracten",
                                "Alle niveaus welkom"
                            ].map((benefit) => (
                                <div
                                    key={benefit}
                                    className="flex items-center justify-center space-x-2 text-white/90"
                                >
                                    <CheckCircle className="h-5 w-5 flex-shrink-0" />
                                    <span className="text-sm font-medium">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/contact"
                                className="group bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105 flex items-center space-x-2 shadow-xl"
                            >
                                <span>Plan je gratis proefles</span>
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Link>

                            <Link
                                href="/membership"
                                className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 flex items-center space-x-2"
                            >
                                <span>Bekijk Prijzen</span>
                            </Link>
                        </div>

                        {/* Trust Badge */}
                        <p className="mt-8 text-white/70 text-sm">
                            ✓ Meer dan 200 tevreden members • ✓ 15+ jaar ervaring • ✓ Professionele coaches
                        </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
                </motion.div>
            </Container>
        </Section>
    );
}
