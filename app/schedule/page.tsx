"use client";

import { motion } from "motion/react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { ScheduleTable } from "@/components/ScheduleTable";
import { RamadanBanner } from "@/components/Shared/RamadanBanner";
import { ScheduleHero } from "@/components/schedule/ScheduleHero";
import { ScheduleLegend } from "@/components/schedule/ScheduleLegend";
import { ScheduleInfoCards } from "@/components/schedule/ScheduleInfoCards";
import { ScheduleCTA } from "@/components/schedule/ScheduleCTA";

export default function SchedulePage() {
    return (
        <div className="pt-20">
            <RamadanBanner />
            <ScheduleHero />
            <ScheduleLegend />

            <Section className="bg-zinc-950 !pt-8">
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

            <ScheduleInfoCards />
            <ScheduleCTA />
        </div>
    );
}
