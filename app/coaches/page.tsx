import { COACHES } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { PageHeader } from "@/components/Shared/PageHeader";
import { TrialBand } from "@/components/Shared/TrialBand";
import { HeadCoachCard } from "@/components/coaches/HeadCoachCard";
import { CoachCard } from "@/components/coaches/CoachCard";

export default function CoachesPage() {
    const [headCoach, ...assistantCoaches] = COACHES;

    return (
        <>
            <PageHeader title="Coaches" image="gi">
                <p>Van je eerste breakfall tot je volgende band.</p>
            </PageHeader>
            <Container className="py-20 md:py-28">
                <HeadCoachCard coach={headCoach} />
                <h2 className="display mt-28 mb-10 text-[clamp(2.6rem,9vw,9rem)]">
                    Assistent-coaches
                </h2>
                <div className="grid gap-x-6 gap-y-16 md:grid-cols-3">
                    {assistantCoaches.map((coach) => (
                        <CoachCard key={coach.id} coach={coach} />
                    ))}
                </div>
            </Container>
            <TrialBand />
        </>
    );
}
