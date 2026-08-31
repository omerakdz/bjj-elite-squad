import { motion } from "motion/react";

interface FormStatusMessageProps {
    status: "success" | "error";
    onClose: () => void;
}

export function FormStatusMessage({ status, onClose }: FormStatusMessageProps) {
    if (status === "success") {
        return (
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 bg-green-600/10 border border-green-600/30 rounded-lg p-4 flex items-start space-x-3"
            >
                <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>
                <div className="flex-1">
                    <h3 className="text-green-400 font-semibold mb-1">
                        Bericht verzonden!
                    </h3>
                    <p className="text-green-300/80 text-sm">
                        Bedankt voor je bericht! Je ontvangt een bevestigingsmail en we
                        nemen zo snel mogelijk contact op.
                    </p>
                </div>
                <button
                    onClick={onClose}
                    className="text-green-400 hover:text-green-300 transition-colors"
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 bg-red-600/10 border border-red-600/30 rounded-lg p-4 flex items-start space-x-3"
        >
            <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                    />
                </svg>
            </div>
            <div className="flex-1">
                <h3 className="text-red-400 font-semibold mb-1">Fout opgetreden</h3>
                <p className="text-red-300/80 text-sm">
                    Er ging iets mis bij het versturen. Probeer het opnieuw of neem direct
                    contact op via email of Instagram.
                </p>
            </div>
            <button
                onClick={onClose}
                className="text-red-400 hover:text-red-300 transition-colors"
            >
                <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                    />
                </svg>
            </button>
        </motion.div>
    );
}
