"use client";

import { motion } from "motion/react";
import { AlertCircle, MapPin } from "lucide-react";
import { isRamadan } from "@/lib/utils";

export function RamadanBanner() {
    if (!isRamadan()) {
        return null;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-amber-600 to-orange-600 border-b-4 border-amber-700"
        >
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-center gap-3 text-white">
                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-center sm:text-left">
                        <p className="font-bold text-sm sm:text-base">
                            Ramadan Schema:
                        </p>
                        <p className="text-sm sm:text-base">
                            Tijdens de Ramadan gaan alleen de trainingen in{" "}
                            <span className="font-bold inline-flex items-center gap-1">
                                <MapPin className="h-4 w-4 inline" />
                                Lier (Kesselsesteenweg 87)
                            </span>
                            {" "}door
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
