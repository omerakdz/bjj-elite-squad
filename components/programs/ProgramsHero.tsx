import { motion } from "motion/react";
import { Target } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";

export function ProgramsHero() {
    return (
        <Section className="bg-gradient-to-br from-black via-zinc-950 to-black">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
                        <Target className="h-4 w-4 text-red-500" />
                        <span className="text-red-500 text-sm font-medium">
                            Kies je discipline
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        Onze Disciplines
                    </h1>
                    <p className="text-xl text-gray-400 mb-8">
                        Gi, No-Gi of Wrestling - elke discipline heeft zijn eigen charme.
                        Combineer ze of focus op één. Jij bepaalt je eigen journey.
                    </p>

                    <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mt-12">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white mb-2">3</div>
                            <div className="text-sm text-gray-400">Disciplines</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white mb-2">30+</div>
                            <div className="text-sm text-gray-400">Uur per week</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white mb-2">∞</div>
                            <div className="text-sm text-gray-400">Mogelijkheden</div>
                        </div>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
