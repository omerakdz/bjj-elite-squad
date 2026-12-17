import Image from "next/image";
import { Belt } from "@/components/Shared/Belt";
import type { Coach } from "@/types";

interface CoachCardProps {
    coach: Coach;
}

export function CoachCard({ coach }: CoachCardProps) {
    return (
        <article className="photo-host">
            <div className="relative aspect-[4/5] overflow-clip bg-mat">
                <Image
                    src={coach.image}
                    alt={coach.name}
                    fill
                    className="photo object-cover object-[50%_30%]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
            </div>
            <h3 className="display mt-6 text-5xl lg:text-6xl">{coach.name}</h3>
            <Belt belt={coach.belt} className="mt-5" />
            <p className="mt-3 text-steel">
                {coach.specialization}, {coach.years}
            </p>
            <p className="mt-4">{coach.bio}</p>
            {coach.achievements.length > 0 && (
                <ul className="mt-5 border-t border-line">
                    {coach.achievements.map((achievement) => (
                        <li key={achievement} className="border-b border-line py-2.5 font-semibold">
                            {achievement}
                        </li>
                    ))}
                </ul>
            )}
        </article>
    );
}
