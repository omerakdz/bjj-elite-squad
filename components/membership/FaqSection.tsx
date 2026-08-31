import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
    question: string;
    answer: string;
}

interface FaqSectionProps {
    faqItems: FaqItem[];
    openFaq: number | null;
    onToggleFaq: (index: number) => void;
}

export function FaqSection({ faqItems, openFaq, onToggleFaq }: FaqSectionProps) {
    return (
        <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
                >
                    <button
                        onClick={() => onToggleFaq(openFaq === index ? -1 : index)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-zinc-800/50 transition-colors"
                    >
                        <span className="font-semibold text-white">{item.question}</span>
                        <ChevronDown
                            className={`h-5 w-5 text-gray-400 transition-transform ${openFaq === index ? "rotate-180" : ""
                                }`}
                        />
                    </button>
                    {openFaq === index && (
                        <div className="px-6 pb-4">
                            <p className="text-gray-400 leading-relaxed">{item.answer}</p>
                        </div>
                    )}
                </motion.div>
            ))}
        </div>
    );
}
