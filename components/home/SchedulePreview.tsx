import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "../Shared/Container";
import { ScheduleTable } from "../ScheduleTable";

export function SchedulePreview() {
    return (
        <section className="relative bg-black">
            <Container className="py-20 md:py-32">
                <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                    <h2 className="display text-[clamp(4rem,14vw,13rem)]">Deze week</h2>
                    <a
                        href={SITE_CONFIG.locations[0].googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link justify-self-start text-lg"
                    >
                        {SITE_CONFIG.contact.address}
                    </a>
                </div>
                <ScheduleTable />
            </Container>
        </section>
    );
}
