import Image from "next/image";
import { Belt } from "@/components/Shared/Belt";
import type { Coach } from "@/types";

interface HeadCoachCardProps {
    coach: Coach;
}

export function HeadCoachCard({ coach }: HeadCoachCardProps) {
    return (
        <article className="photo-host grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="relative aspect-[4/5] overflow-clip bg-mat lg:col-span-6">
                <Image
                    src={coach.image}
                    alt={coach.name}
                    fill
                    className="photo object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                />
            </div>
            <div className="lg:col-span-6">
                <p className="font-semibold text-steel">Hoofdcoach</p>
                <h2 className="display mt-3 text-[clamp(4rem,10vw,9rem)]">{coach.name}</h2>
                <Belt belt={coach.belt} className="mt-8 max-w-96" />
                <p className="mt-3 text-steel">
                    {coach.specialization}, {coach.years}
                </p>
                <p className="mt-6 max-w-2xl text-lg">{coach.bio}</p>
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
            </div>
        </article>
    );
}
