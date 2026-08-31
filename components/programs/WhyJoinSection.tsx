import { motion } from "motion/react";
import { Users, Target, Trophy } from "lucide-react";

const whyJoinReasons = [
    {
        icon: Users,
        title: "Ervaren Coaches",
        description:
            "Train met black belts en competitie-fighters. Onze coaches hebben internationale ervaring en weten hoe je snel progressie maakt.",
        gradient: "from-red-600 to-red-700",
    },
    {
        icon: Target,
        title: "Flexibel Trainen",
        description:
            "30+ trainingsuren per week. Train wanneer het jou uitkomt. Ochtend, middag of avond - wij zijn er.",
        gradient: "from-blue-600 to-blue-700",
    },
    {
        icon: Trophy,
        title: "Competitie Ready",
        description:
            "Of je nu voor fun traint of competities wilt doen - wij bereiden je voor op jouw doelen. Elk niveau is welkom.",
        gradient: "from-yellow-600 to-yellow-700",
    },
];

export function WhyJoinSection() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyJoinReasons.map((reason, index) => (
                <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
                >
                    <div
                        className={`w-16 h-16 bg-linear-to-br ${reason.gradient} rounded-full flex items-center justify-center mx-auto mb-6`}
                    >
                        <reason.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{reason.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{reason.description}</p>
                </motion.div>
            ))}
        </div>
    );
}
