"use client";

import Image from "next/image";
import Link from "next/link";
import { useFighters } from "@/hooks/useFighters";
import { Belt } from "../Shared/Belt";
import { Container } from "../Shared/Container";

/** Sideways line-up of the competition team. */
export function Roster() {
    const { fighters, isLoading } = useFighters("adults");

    if (!isLoading && fighters.length === 0) return null;

    return (
        <section className="py-20 md:py-32">
            <Container className="mb-10 flex flex-wrap items-end justify-between gap-6">
                <h2 className="display text-[clamp(4rem,14vw,13rem)]">Het team</h2>
                <Link href="/fighters" className="link text-lg">
                    Alle vechters
                </Link>
            </Container>
            <ul
                tabIndex={0}
                aria-label="Vechters"
                className="flex min-h-[30rem] snap-x gap-3 overflow-x-auto scroll-px-5 px-5 pb-6 [scrollbar-color:var(--color-belt)_var(--color-line)] sm:scroll-px-8 sm:px-8 lg:scroll-px-12 lg:px-12"
            >
                {fighters.slice(0, 10).map((fighter) => (
                    <li key={fighter.id} className="photo-host w-64 shrink-0 snap-start md:w-80">
                        <div className="relative aspect-[3/4] overflow-clip bg-mat">
                            <Image
                                src={fighter.image}
                                alt={fighter.name}
                                fill
                                sizes="320px"
                                className="photo object-cover"
                                style={{ objectPosition: fighter.imagePosition || "center" }}
                            />
                        </div>
                        <h3 className="display mt-4 text-4xl">{fighter.name}</h3>
                        <Belt belt={fighter.belt} className="mt-3" />
                    </li>
                ))}
            </ul>
        </section>
    );
}
