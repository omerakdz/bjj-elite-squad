import { motion } from "motion/react";
import { Trophy, Award, Target } from "lucide-react";

const stats = [
    {
        icon: Trophy,
        value: "30+",
        label: "Actieve Vechters",
        color: "text-yellow-500",
    },
    {
        icon: Award,
        value: "70+",
        label: "Medailles",
        color: "text-red-500",
    },
    {
        icon: Target,
        value: "20+",
        label: "Toernooien",
        color: "text-blue-500",
    },
];

export function FighterStats() {
    return (
        <div className="grid grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                >
                    <stat.icon className={`h-8 w-8 ${stat.color} mx-auto mb-3`} />
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
            ))}
        </div>
    );
}
