import { motion } from "motion/react";
import { Clock, Info, Calendar } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";

const infoCards = [
    {
        icon: Clock,
        title: "Flexibele Tijden",
        description:
            "Train 's ochtends vroeg, tijdens lunch of 's avonds. Wij passen ons aan jouw schema aan.",
        gradient: "from-blue-600 to-blue-700",
        delay: 0.1,
    },
    {
        icon: Info,
        title: "Alle Niveaus",
        description:
            "Speciale beginnerslessen en all-level classes. Iedereen traint op eigen tempo.",
        gradient: "from-red-600 to-red-700",
        delay: 0.2,
    },
    {
        icon: Calendar,
        title: "Open Mat",
        description:
            "Vrijdag en zaterdag open mat voor rolling, drilling en techniek verfijning.",
        gradient: "from-yellow-600 to-yellow-700",
        delay: 0.3,
    },
];

export function ScheduleInfoCards() {
    return (
        <Section className="bg-black">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {infoCards.map((card) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: card.delay, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                        >
                            <div
                                className={`w-12 h-12 bg-linear-to-br ${card.gradient} rounded-lg flex items-center justify-center mb-4`}
                            >
                                <card.icon className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="text-white font-bold mb-2">{card.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
