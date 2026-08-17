"use client";

import { motion } from "motion/react";
import { AlertCircle } from "lucide-react";

export function TrainingBreakBanner() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-red-600 border-b-4 border-red-800"
        >
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-center gap-3 text-white">
                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-center sm:text-left">
                        <p className="font-bold text-sm sm:text-base">
                            Zomervakantie:
                        </p>
                        <p className="text-sm sm:text-base">
                            Vanwege de zomervakantie gaan er tijdelijk geen trainingen door.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}