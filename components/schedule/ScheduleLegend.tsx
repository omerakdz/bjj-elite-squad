import { motion } from "motion/react";
import { Info } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";

const legendItems = [
    { color: "bg-blue-600", label: "Gi Jiu-Jitsu" },
    { color: "bg-red-600", label: "No-Gi Jiu-Jitsu" },
    { color: "bg-yellow-600", label: "Wrestling" },
    { color: "bg-gray-600", label: "Open Mat / Sparring" },
];

export function ScheduleLegend() {
    return (
        <Section className="bg-zinc-950 py-8">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                >
                    <div className="flex items-start space-x-3 mb-4">
                        <Info className="h-5 w-5 text-red-500 mt-0.5" />
                        <div>
                            <h3 className="text-white font-semibold mb-2">Legenda</h3>
                            <div className="flex flex-wrap gap-4 text-sm">
                                {legendItems.map((item) => (
                                    <div
                                        key={item.label}
                                        className="flex items-center space-x-2"
                                    >
                                        <div className={`w-3 h-3 ${item.color} rounded-sm`}></div>
                                        <span className="text-gray-400">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
