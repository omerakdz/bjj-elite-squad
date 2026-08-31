import { motion } from "motion/react";
import Image from "next/image";
import { Edit, Trash2 } from "lucide-react";
import { getBeltColor } from "@/lib/utils";
import { Fighter } from "@/types";

interface FighterCardProps {
    fighter: Fighter;
    index: number;
    onClick: () => void;
    isAdminMode?: boolean;
    onDelete?: (e: React.MouseEvent) => void;
}

export function FighterCard({
    fighter,
    index,
    onClick,
    isAdminMode,
    onDelete,
}: FighterCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            onClick={onClick}
            className="group bg-zinc-900 border border-zinc-800 rounded-xl md:rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/10 cursor-pointer relative"
        >
            {isAdminMode && (
                <div className="absolute top-2 left-2 md:top-4 md:left-4 z-10 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <div className="bg-red-600 hover:bg-red-700 p-2 md:p-2.5 rounded-full shadow-lg">
                        <Edit className="h-3 w-3 md:h-4 md:w-4 text-white" />
                    </div>
                </div>
            )}

            {isAdminMode && onDelete && (
                <div className="absolute top-2 right-2 md:top-4 md:right-4 z-10 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={onDelete}
                        className="bg-red-600 hover:bg-red-800 p-2 md:p-2.5 rounded-full shadow-lg"
                    >
                        <Trash2 className="h-3 w-3 md:h-4 md:w-4 text-white" />
                    </button>
                </div>
            )}

            <div className="relative h-48 md:h-80 bg-linear-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center pt-4 md:pt-12">
                    <div className="w-28 h-28 md:w-48 md:h-48 bg-linear-to-br from-red-600 to-red-700 rounded-full overflow-hidden border-2 md:border-4 border-red-600 flex items-center justify-center relative">
                        <Image
                            src={fighter.image}
                            alt={fighter.name}
                            fill
                            sizes="(max-width: 768px) 112px, 192px"
                            className="object-cover"
                            style={{
                                transform: fighter.imageScale
                                    ? `scale(${fighter.imageScale})`
                                    : undefined,
                                transformOrigin: "center center",
                                objectPosition: fighter.imagePosition || "center",
                            }}
                            priority
                            quality={85}
                        />
                    </div>
                </div>

                <div
                    className={`absolute top-2 right-2 md:top-4 md:right-4 ${getBeltColor(
                        fighter.belt
                    )} backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-md md:rounded-lg border border-white/10`}
                >
                    <p className="text-xs md:text-sm font-semibold text-white">
                        {fighter.belt}
                    </p>
                </div>
            </div>

            <div className="p-3 md:p-6">
                <h3 className="text-base md:text-2xl font-bold text-white mb-2 truncate">
                    {fighter.name}
                </h3>

                <div className="space-y-2 md:space-y-3">
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Leeftijd</span>
                        <span className="text-white font-semibold">{fighter.age} jr</span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Gewicht</span>
                        <span className="text-white font-semibold">
                            {fighter.weightClass}
                        </span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Specialiteit</span>
                        <span className="text-red-500 font-semibold">
                            {fighter.specialty}
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
