import { motion } from "motion/react";
import Image from "next/image";
import { Award } from "lucide-react";
import { getBeltColor } from "@/lib/utils";

interface Coach {
    id: string;
    name: string;
    belt: string;
    years: string;
    specialization: string;
    bio: string;
    achievements: string[];
    image: string;
}

interface CoachCardProps {
    coach: Coach;
    index: number;
}

export function CoachCard({ coach, index }: CoachCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/10"
        >
            <div className="relative h-96 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center pt-16 pb-8">
                    <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-red-600">
                        <Image
                            src={coach.image}
                            alt={`${coach.name} - ${coach.belt} BJJ coach bij BJJ Elite Squad`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                </div>

                <div
                    className={`absolute top-4 right-4 ${getBeltColor(
                        coach.belt
                    )} backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10`}
                >
                    <p className="text-sm font-bold text-white">{coach.belt}</p>
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{coach.name}</h3>
                <p className="text-red-500 font-semibold mb-1">
                    {coach.specialization}
                </p>
                <p className="text-gray-400 text-sm mb-4">{coach.years}</p>

                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {coach.bio}
                </p>

                {coach.achievements.length > 0 && (
                    <div>
                        <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                            <Award className="h-4 w-4 text-yellow-500" />
                            Achievements
                        </h4>
                        <ul className="space-y-1">
                            {coach.achievements.map((achievement, achIndex) => (
                                <li
                                    key={achIndex}
                                    className="text-gray-300 text-xs flex items-start"
                                >
                                    <span className="text-red-500 mr-2">•</span>
                                    {achievement}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
