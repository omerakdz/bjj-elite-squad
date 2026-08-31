import { motion } from "motion/react";
import { Calendar } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import Image from "next/image";

export function ScheduleHero() {
    return (
        <Section className="bg-linear-to-br from-black via-zinc-950 to-black pt-10 md:pt-16 !pb-2">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
                        <Calendar className="h-4 w-4 text-red-500" />
                        <span className="text-red-500 text-sm font-medium">
                            Mortsel
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        Trainingsschema
                    </h1>
                    <p className="text-xl text-gray-400 mb-8">
                        Train in Mortsel. Boxing, MMA en Wrestling + Grappling. Flexibele schema voor alle niveaus.
                    </p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="mt-1"
                    >
                        <Image
                            src="/images/bjjXsuplex2.png"
                            alt="BJJ x Suplex"
                            width={300}
                            height={200}
                            className="mx-auto rounded-lg"
                            priority
                        />
                    </motion.div>
                </motion.div>
            </Container>
        </Section>
    );
}
