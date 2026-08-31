"use client";

import { COACHES } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { CoachesHero } from "@/components/coaches/CoachesHero";
import { HeadCoachCard } from "@/components/coaches/HeadCoachCard";
import { CoachCard } from "@/components/coaches/CoachCard";

export default function CoachesPage() {
    const headCoach = COACHES[0];
    const assistantCoaches = COACHES.slice(1);

    return (
        <div className="pt-20">
            <CoachesHero />

            <Section className="bg-zinc-950">
                <Container>
                    <Heading
                        title="Hoofdcoach"
                        subtitle="Onze Head Instructor"
                        centered
                        className="mb-12"
                    />
                    <HeadCoachCard coach={headCoach} />
                </Container>
            </Section>

            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Assistent Coaches"
                        subtitle="Onze toegewijde hulpcoaches"
                        centered
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {assistantCoaches.map((coach, index) => (
                            <CoachCard key={coach.id} coach={coach} index={index} />
                        ))}
                    </div>
                </Container>
            </Section>
        </div>
    );
}
