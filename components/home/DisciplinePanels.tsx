import Image from "next/image";
import Link from "next/link";
import { DISCIPLINES } from "@/lib/constants";
import { Container } from "../Shared/Container";

const SHORT_TITLES: Record<string, string> = {
    gi: "Gi",
    nogi: "No-Gi",
    wrestling: "Wrestling",
};

/** Full-screen panels that pin on top of each other while you scroll. */
export function DisciplinePanels() {
    return (
        <section aria-label="Disciplines">
            {DISCIPLINES.map((discipline) => (
                <article
                    key={discipline.id}
                    className="sticky top-[5.2rem] isolate flex h-[calc(100svh-5.2rem)] min-h-[32rem] flex-col justify-between overflow-clip border-t border-line bg-black"
                >
                    <div className="absolute inset-0 -z-10 overflow-clip md:left-1/4">
                        <Image
                            src={discipline.image}
                            alt={discipline.imageAlt}
                            fill
                            sizes="(max-width: 768px) 160vw, 75vw"
                            className="drift object-cover"
                            style={{ objectPosition: discipline.imagePosition }}
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(to_top,black_6%,rgb(0_0_0/0.2)_50%,rgb(0_0_0/0.65))] md:bg-[linear-gradient(to_right,black,transparent_60%),linear-gradient(to_top,black,transparent_45%,transparent_55%,rgb(0_0_0/0.75))]" />
                    </div>

                    <Container className="pt-8 md:pt-10">
                        <h2 className="display squeeze text-[min(20.4vw,24rem)] whitespace-nowrap">
                            {SHORT_TITLES[discipline.id]}
                        </h2>
                    </Container>

                    <Container className="pb-10 md:pb-14">
                        <p className="max-w-xl text-lg font-medium md:text-xl">
                            {discipline.description}
                        </p>
                        <Link href="/programs" className="link mt-6 inline-block">
                            Wat je leert in {discipline.title}
                        </Link>
                    </Container>
                </article>
            ))}
        </section>
    );
}
