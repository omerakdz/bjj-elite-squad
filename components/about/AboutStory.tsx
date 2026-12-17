import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";

export function AboutStory() {
    return (
        <Container className="py-20 md:py-28">
            <div className="grid gap-8 lg:grid-cols-12">
                <h2 className="display text-[clamp(4rem,9vw,9rem)] lg:col-span-6">
                    Sinds
                    <br />
                    {SITE_CONFIG.foundedYear}
                </h2>
                <div className="max-w-2xl space-y-5 text-lg md:text-xl lg:col-span-6 lg:self-end">
                    <p>
                        We begonnen de club omdat we een plek wilden waar beginners en
                        ervaren sporters samen beter worden. Iedereen is welkom, ongeacht
                        leeftijd, ervaring of doel.
                    </p>
                    <p>
                        Je traint voor wedstrijden, voor zelfverdediging, voor je conditie,
                        of gewoon omdat je de sport leuk vindt. Op de mat maakt dat geen
                        verschil: je helpt elkaar elke training verder.
                    </p>
                </div>
            </div>
            <div className="photo-host roll-out mt-14 overflow-clip md:mt-20">
                <Image
                    src="/images/group-photos/group-picture1.jpg"
                    alt="Het team van BJJ Elite Squad naast elkaar op de mat"
                    width={3024}
                    height={1102}
                    sizes="(max-width: 640px) 200vw, 100vw"
                    className="photo aspect-[4/3] w-full object-cover sm:aspect-[2.74/1]"
                />
            </div>
        </Container>
    );
}
