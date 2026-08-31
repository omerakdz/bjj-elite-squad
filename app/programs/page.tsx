"use client";

import { motion } from "motion/react";
import { DISCIPLINES } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { ProgramCard } from "@/components/ProgramCard";
import { ProgramsHero } from "@/components/programs/ProgramsHero";
import { WhyJoinSection } from "@/components/programs/WhyJoinSection";

export default function ProgramsPage() {
    return (
        <div className="pt-20">
            <ProgramsHero />

            <Section className="bg-zinc-950">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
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

            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Waarom BJJ Elite Squad?"
                        subtitle="Wat ons anders maakt"
                        centered
                        className="mb-16"
                    />
                    <WhyJoinSection />
                </Container>
            </Section>
        </div>
    );
}
