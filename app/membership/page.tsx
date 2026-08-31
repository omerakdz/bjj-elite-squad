"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { FAQ, MEMBERSHIP_PLANS } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { MembershipCard } from "@/components/MemberShip";
import { MembershipHero } from "@/components/membership/MembershipHero";
import { BenefitsSection } from "@/components/membership/BenefitsSection";
import { FaqSection } from "@/components/membership/FaqSection";

export default function MembershipPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div className="pt-20">
            <MembershipHero />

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

            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Wat je krijgt"
                        subtitle="Alle voordelen van je membership"
                        centered
                        className="mb-16"
                    />
                    <BenefitsSection />
                </Container>
            </Section>

            <Section className="bg-zinc-950">
                <Container>
                    <Heading title="Veelgestelde Vragen" centered className="mb-12" />
                    <FaqSection
                        faqItems={FAQ}
                        openFaq={openFaq}
                        onToggleFaq={setOpenFaq}
                    />
                </Container>
            </Section>
        </div>
    );
}
