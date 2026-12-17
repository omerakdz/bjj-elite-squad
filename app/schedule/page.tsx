import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { PageHeader } from "@/components/Shared/PageHeader";
import { RamadanBanner } from "@/components/Shared/RamadanBanner";
import { TrialBand } from "@/components/Shared/TrialBand";
import { ScheduleTable } from "@/components/ScheduleTable";

export default function SchedulePage() {
    const location = SITE_CONFIG.locations[0];

    return (
        <>
            <PageHeader title="Schema" image="takedown" imagePosition="50% 32%">
                <p>Elke training staat open voor alle niveaus, ook voor je eerste keer.</p>
            </PageHeader>
            <RamadanBanner />
            <Container className="py-16 md:py-24">
                <h2 className="sr-only">Trainingen per dag</h2>
                <ScheduleTable />
            </Container>
            <section className="bg-mat">
                <Container className="flex flex-col gap-10 py-16 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="display text-6xl md:text-8xl">
                            Krijgsbaan 118
                            <br />
                            {location.postalCode} {location.city}
                        </h2>
                        <a
                            href={location.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link mt-8 inline-block"
                        >
                            Route in Google Maps
                        </a>
                    </div>
                    <Image
                        src="/images/bjjXsuplex2.png"
                        alt="Logo's van BJJ Elite Squad en Suplex"
                        width={420}
                        height={420}
                        className="-my-10 w-72 md:w-96"
                    />
                </Container>
            </section>
            <TrialBand />
        </>
    );
}
