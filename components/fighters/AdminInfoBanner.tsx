import { motion } from "motion/react";
import { Edit } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";

export function AdminInfoBanner() {
    return (
        <Section className="bg-zinc-950">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-8 p-4 md:p-6 bg-linear-to-r from-red-600/10 to-red-700/10 border border-red-600/20 rounded-xl"
                >
                    <div className="flex items-start gap-3">
                        <Edit className="h-5 w-5 md:h-6 md:w-6 text-red-500 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="text-white font-semibold text-base md:text-lg mb-2">
                                Trainer modus actief
                            </h3>
                            <p className="text-gray-400 text-sm md:text-base">
                                Je kunt nu vechtersprofielen aanpassen.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
