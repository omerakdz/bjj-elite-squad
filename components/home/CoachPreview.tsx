import Image from "next/image";
import Link from "next/link";
import { COACHES } from "@/lib/constants";
import { Belt } from "../Shared/Belt";
import { Container } from "../Shared/Container";

export function CoachPreview() {
    const coach = COACHES[0];
    const [firstName, ...lastName] = coach.name.split(" ");

    return (
        <section className="overflow-clip bg-mat">
            <Container className="grid gap-x-16 py-20 md:py-32 lg:grid-cols-12">
                <h2 className="display text-[min(21vw,21rem)] lg:text-[min(17vw,21rem)] lg:col-span-12">
                    <span className="block">{firstName}</span>
                    <span className="block lg:text-right">{lastName.join(" ")}</span>
                </h2>
                <div className="roll-out relative mt-8 aspect-[4/5] lg:col-span-6 lg:-mt-[min(13.4vw,16.6rem)]">
                    <Image
                        src="/images/action/podium.jpg"
                        alt={`${coach.name} met twee medailles op de hoogste trede van het podium op het Belgisch kampioenschap jiujitsu`}
                        fill
                        sizes="(max-width: 1024px) 160vw, 75vw"
                        className="object-cover object-[54%_50%]"
                    />
                </div>
                <div className="mt-10 lg:col-span-6 lg:mt-12 lg:self-end">
                    <Belt belt={coach.belt} className="max-w-80" />
                    <p className="mt-6 text-lg">{coach.bio}</p>
                    <ul className="mt-8 border-t border-line">
                        {coach.achievements.map((achievement) => (
                            <li
                                key={achievement}
                                className="session border-b border-line py-3 font-semibold transition-[padding] duration-300 hover:px-4"
                            >
                                {achievement}
                            </li>
                        ))}
                    </ul>
                    <Link href="/coaches" className="link mt-10 inline-block">
                        Alle coaches
                    </Link>
                </div>
            </Container>
        </section>
    );
}
