import { FighterCard } from "./FighterCard";
import { Fighter } from "@/types";

interface FighterGridProps {
    fighters: Fighter[];
    isLoading: boolean;
    currentPage: number;
    totalPages: number;
    gridRef: React.RefObject<HTMLDivElement | null>;
    onPageChange: (page: number) => void;
    onFighterClick: (fighter: Fighter) => void;
    isAdminMode: boolean;
    onDelete: (fighterId: number, fighterName: string, e: React.MouseEvent) => void;
}

const GRID = "grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 lg:grid-cols-4";

export function FighterGrid({
    fighters,
    isLoading,
    currentPage,
    totalPages,
    gridRef,
    onPageChange,
    onFighterClick,
    isAdminMode,
    onDelete,
}: FighterGridProps) {
    return (
        <div ref={gridRef}>
            {fighters.length > 0 ? (
                <ul className={GRID}>
                    {fighters.map((fighter) => (
                        <FighterCard
                            key={fighter.id}
                            fighter={fighter}
                            isAdminMode={isAdminMode}
                            onEdit={() => onFighterClick(fighter)}
                            onDelete={(e) => onDelete(fighter.id, fighter.name, e)}
                        />
                    ))}
                </ul>
            ) : isLoading ? (
                <div role="status">
                    <p className="sr-only">Laden...</p>
                    <div className={GRID}>
                        {Array.from({ length: 8 }, (_, i) => (
                            <div key={i} className="aspect-[4/5] bg-mat" />
                        ))}
                    </div>
                </div>
            ) : (
                <p className="py-10 text-lg">
                    We kunnen de vechters nu niet tonen. Probeer het later opnieuw.
                </p>
            )}

            {totalPages > 1 && (
                <nav aria-label="Pagina's" className="mt-14 flex flex-wrap gap-2">
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => onPageChange(i)}
                            aria-label={`Pagina ${i + 1}`}
                            aria-current={i === currentPage ? "page" : undefined}
                            className={`size-12 cursor-pointer border border-white/40 font-bold transition-colors ${
                                i === currentPage ? "bg-white text-black" : "hover:border-white"
                            }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </nav>
            )}
        </div>
    );
}
