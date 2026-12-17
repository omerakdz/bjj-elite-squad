import Image from "next/image";
import { DISCIPLINES } from "@/lib/constants";
import { Container } from "./Shared/Container";

export function DisciplineList() {
    return (
        <>
            {DISCIPLINES.map((discipline, index) => (
                <section
                    key={discipline.id}
                    className={`overflow-clip py-20 md:py-28 ${index % 2 ? "bg-mat" : ""}`}
                >
                    <Container>
                        <h2 className="display squeeze text-[min(10.2vw,12rem)] whitespace-nowrap">
                            {discipline.title}
                        </h2>
                        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
                            <div
                                className={`roll-out relative aspect-[4/3] overflow-clip lg:col-span-7 ${
                                    index % 2 ? "lg:order-2" : ""
                                }`}
                            >
                                <Image
                                    src={discipline.image}
                                    alt={discipline.imageAlt}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 58vw"
                                    className="object-cover"
                                    style={{ objectPosition: discipline.imagePosition }}
                                />
                            </div>
                            <div className="lg:col-span-5 lg:self-end">
                                <p className="text-lg font-medium md:text-xl">
                                    {discipline.description}
                                </p>
                                <h3 className="mt-8 font-bold">Wat je leert</h3>
                                <ul className="mt-3 border-t border-line">
                                    {discipline.features.map((feature) => (
                                        <li key={feature} className="border-b border-line py-3">
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-6 text-steel">{discipline.forWho}</p>
                            </div>
                        </div>
                    </Container>
                </section>
            ))}
        </>
    );
}
