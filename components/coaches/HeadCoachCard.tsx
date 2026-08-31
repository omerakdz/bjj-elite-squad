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

interface HeadCoachCardProps {
    coach: Coach;
}

export function HeadCoachCard({ coach }: HeadCoachCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
        >
            <div className="group bg-zinc-900 border-2 border-red-600/30 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 shadow-2xl shadow-red-600/10">
                <div className="lg:flex">
                    <div className="relative lg:w-1/2 h-96 lg:h-[28rem] bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center pt-20 lg:pt-32 pb-8 lg:pb-12">
                            <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-red-600 shadow-2xl shadow-red-600/50">
                                <Image
                                    src={coach.image}
                                    alt={`${coach.name} - ${coach.belt} BJJ coach bij BJJ Elite Squad`}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    priority
                                />
                            </div>
                        </div>

                        <div
                            className={`absolute top-6 right-6 ${getBeltColor(
                                coach.belt
                            )} backdrop-blur-sm px-6 py-3 rounded-lg border border-white/10`}
                        >
                            <p className="text-base font-bold text-white">{coach.belt}</p>
                        </div>

                        <div className="absolute top-6 left-6 bg-red-600 px-6 py-3 rounded-lg">
                            <p className="text-sm font-bold text-white">HEAD COACH</p>
                        </div>
                    </div>

                    <div className="lg:w-1/2 p-8">
                        <h3 className="text-3xl font-bold text-white mb-2">
                            {coach.name}
                        </h3>
                        <p className="text-red-500 font-bold text-lg mb-1">
                            {coach.specialization}
                        </p>
                        <p className="text-gray-400 mb-6">{coach.years}</p>

                        <p className="text-gray-300 leading-relaxed mb-6">{coach.bio}</p>

                        <div>
                            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <Award className="h-5 w-5 text-yellow-500" />
                                Achievements
                            </h4>
                            <ul className="space-y-2">
                                {coach.achievements.map((achievement, index) => (
                                    <li
                                        key={index}
                                        className="text-gray-300 text-sm flex items-start"
                                    >
                                        <span className="text-red-500 mr-2">•</span>
                                        {achievement}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
