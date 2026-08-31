import { motion } from "motion/react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";

export function ScheduleCTA() {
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
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Kom langs voor een gratis proefles
                    </h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Ervaar zelf hoe een training eruit ziet. Kies een tijdstip dat jou
                        uitkomt.
                    </p>
                    <a
                        href="/contact"
                        className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                    >
                        Plan je proefles
                    </a>
                </motion.div>
            </Container>
        </Section>
    );
}
