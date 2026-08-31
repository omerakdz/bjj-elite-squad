import { motion } from "motion/react";
import { Trophy } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";

export function FightersCTA() {
    return (
        <Section className="bg-zinc-950">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-linear-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center"
                >
                    <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Wil jij ook competitie draaien?
                    </h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        We bereiden fighters voor op alle niveaus. Van lokale toernooien tot
                        internationale kampioenschappen - we helpen je om je doelen te
                        bereiken.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/contact"
                            className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                        >
                            Start je competitie journey
                        </a>
                        <a
                            href="/schedule"
                            className="inline-block bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200"
                        >
                            Bekijk trainingsschema
                        </a>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
