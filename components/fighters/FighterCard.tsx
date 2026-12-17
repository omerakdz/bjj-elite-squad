import Image from "next/image";
import { Belt } from "@/components/Shared/Belt";
import { Fighter } from "@/types";

interface FighterCardProps {
    fighter: Fighter;
    isAdminMode?: boolean;
    onEdit: () => void;
    onDelete: (e: React.MouseEvent) => void;
}

export function FighterCard({ fighter, isAdminMode, onEdit, onDelete }: FighterCardProps) {
    return (
        <li className="photo-host">
            <div className="relative aspect-[4/5] overflow-clip bg-mat">
                <Image
                    src={fighter.image}
                    alt={fighter.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="photo object-cover"
                    style={{
                        transform: fighter.imageScale
                            ? `scale(${fighter.imageScale})`
                            : undefined,
                        objectPosition: fighter.imagePosition || "center",
                    }}
                />
            </div>
            <h3 className="display mt-4 text-[min(1.5rem,5.3vw)] leading-none break-words md:text-3xl xl:text-4xl">{fighter.name}</h3>
            <Belt belt={fighter.belt} className="mt-3" />
            <p className="mt-1 text-sm text-steel">
                {fighter.age} jaar, {fighter.weightClass.replace(/(\d)\s*kg/i, "$1 kg")},{" "}
                {fighter.specialty}
            </p>
            {isAdminMode && (
                <div className="mt-3 flex gap-5 text-sm font-semibold">
                    <button onClick={onEdit} className="cursor-pointer py-1 underline">
                        Bewerken
                    </button>
                    <button onClick={onDelete} className="cursor-pointer py-1 text-[#ff5a5f] underline">
                        Verwijderen
                    </button>
                </div>
            )}
        </li>
    );
}
