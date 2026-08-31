import { motion } from "motion/react";
import { Trophy } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";

export function FightersHero() {
    return (
        <Section className="bg-linear-to-br from-black via-zinc-950 to-black">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
                        <Trophy className="h-4 w-4 text-red-500" />
                        <span className="text-red-500 text-sm font-medium">
                            Onze Champions
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        Onze Vechters
                    </h1>
                    <p className="text-xl text-gray-400 mb-8">
                        Meet de competitie vechters van BJJ Elite Squad. Van lokale
                        toernooien tot internationale kampioenschappen - dit zijn onze
                        warriors.
                    </p>
                </motion.div>
            </Container>
        </Section>
    );
}
