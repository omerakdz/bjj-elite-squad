"use client";

import { motion } from "motion/react";
import { MEMBERSHIP_PLANS, FAQ } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { MembershipCard } from "@/components/MemberShip";
import { CreditCard, Shield, Zap, HelpCircle } from "lucide-react";
import { useState } from "react";

export default function MembershipPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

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
                            <CreditCard className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                Flexibel & Transparant
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Lidmaatschap
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Geen verborgen kosten, geen lange contracten. Gewoon eerlijke prijzen
                            voor world-class BJJ training.
                        </p>
                    </motion.div>
                </Container>
            </Section>

            {/* Pricing Cards */}
            <Section className="bg-zinc-950">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {MEMBERSHIP_PLANS.map((plan, index) => (
                            <motion.div
                                key={plan.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <MembershipCard
                                    name={plan.name}
                                    price={plan.price}
                                    period={plan.period}
                                    description={plan.description}
                                    features={plan.features}
                                    popular={plan.popular}
                                    cta={plan.cta}
                                    index={index}
                                />
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Benefits Section */}
            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Wat je krijgt"
                        subtitle="Alle voordelen van je membership"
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
                                <Zap className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Onbeperkt Trainen
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Train zo vaak je wilt. Gi, No-Gi, Wrestling - alle disciplines inbegrepen.
                                30+ uur per week beschikbaar.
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
                                <Shield className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Geen Lange Contracten
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Maandelijks opzegbaar. We geloven in kwaliteit, niet in je vastzetten aan contracten.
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
                                <HelpCircle className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Gratis Proefles
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Probeer eerst voordat je lid wordt. Geen kosten, geen verplichtingen.
                                Gewoon ervaren hoe het is.
                            </p>
                        </motion.div>
                    </div>
                </Container>
            </Section>

            {/* FAQ Section */}
            <Section className="bg-zinc-950">
                <Container>
                    <Heading
                        title="Veelgestelde Vragen"
                        centered
                        className="mb-12"
                    />

                    <div className="max-w-3xl mx-auto space-y-4">
                        {FAQ.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-zinc-800/50 transition-colors"
                                >
                                    <span className="text-white font-semibold pr-8">
                                        {faq.question}
                                    </span>
                                    <div className={`transform transition-transform ${openFaq === index ? "rotate-180" : ""
                                        }`}>
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? "max-h-96" : "max-h-0"
                                    }`}>
                                    <div className="px-6 pb-5 text-gray-400 leading-relaxed">
                                        {faq.answer}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* CTA */}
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
                            Klaar om lid te worden?
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Start met een gratis proefles. Ervaar zelf de kwaliteit van onze training.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href="/contact"
                                className="bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                            >
                                Plan Gratis Proefles
                            </a>
                            <a
                                href="/schedule"
                                className="bg-white/10 hover:bg-white/20 border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200"
                            >
                                Bekijk Schema
                            </a>
                        </div>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}