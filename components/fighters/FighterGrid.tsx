import { ChevronLeft, ChevronRight } from "lucide-react";
import { FighterCard } from "./FighterCard";
import { Fighter } from "@/types";

interface FighterGridProps {
    fighters: Fighter[];
    currentPage: number;
    totalPages: number;
    gridRef: React.RefObject<HTMLDivElement | null>;
    onPageChange: (page: number) => void;
    onFighterClick: (fighter: Fighter) => void;
    isAdminMode: boolean;
    onDelete: (fighterId: number, fighterName: string, e: React.MouseEvent) => void;
}

export function FighterGrid({
    fighters,
    currentPage,
    totalPages,
    gridRef,
    onPageChange,
    onFighterClick,
    isAdminMode,
    onDelete,
}: FighterGridProps) {
    return (
        <>
            <div
                ref={gridRef}
                className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 min-h-[600px] md:min-h-[800px]"
            >
                {fighters.map((fighter, index) => (
                    <FighterCard
                        key={`${fighter.id}-${currentPage}`}
                        fighter={fighter}
                        index={index}
                        onClick={() => onFighterClick(fighter)}
                        isAdminMode={isAdminMode}
                        onDelete={(e) => onDelete(fighter.id, fighter.name, e)}
                    />
                ))}
            </div>

            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 md:gap-4 mt-8 md:mt-12">
                    <button
                        onClick={() => onPageChange(Math.max(0, currentPage - 1))}
                        disabled={currentPage === 0}
                        className="p-2 md:p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-red-600/50 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-zinc-800 transition-all duration-200"
                    >
                        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </button>

                    <div className="flex items-center gap-2">
                        {Array.from({ length: totalPages }).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => onPageChange(i)}
                                className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-200 ${i === currentPage
                                    ? "bg-red-600 w-6 md:w-8"
                                    : "bg-zinc-700 hover:bg-zinc-600"
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={() =>
                            onPageChange(Math.min(totalPages - 1, currentPage + 1))
                        }
                        disabled={currentPage === totalPages - 1}
                        className="p-2 md:p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-red-600/50 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-zinc-800 transition-all duration-200"
                    >
                        <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </button>
                </div>
            )}
        </>
    );
}
