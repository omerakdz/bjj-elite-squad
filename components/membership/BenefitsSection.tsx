import { motion } from "motion/react";
import { Zap, Shield, HelpCircle } from "lucide-react";

const benefits = [
    {
        icon: Zap,
        title: "Onbeperkt Trainen",
        description:
            "Train zo vaak je wilt. Gi, No-Gi, Wrestling - alle disciplines inbegrepen. 30+ uur per week beschikbaar.",
        gradient: "from-red-600 to-red-700",
    },
    {
        icon: Shield,
        title: "Geen Lange Contracten",
        description:
            "Maandelijks opzegbaar. We geloven in kwaliteit, niet in je vastzetten aan contracten.",
        gradient: "from-blue-600 to-blue-700",
    },
    {
        icon: HelpCircle,
        title: "Gratis Proefles",
        description:
            "Probeer eerst voordat je lid wordt. Geen kosten, geen verplichtingen. Gewoon ervaren hoe het is.",
        gradient: "from-yellow-600 to-yellow-700",
    },
];

export function BenefitsSection() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
                <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
                >
                    <div
                        className={`w-16 h-16 bg-linear-to-br ${benefit.gradient} rounded-full flex items-center justify-center mx-auto mb-6`}
                    >
                        <benefit.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">
                        {benefit.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                </motion.div>
            ))}
        </div>
    );
}
