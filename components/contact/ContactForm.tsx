import { motion } from "motion/react";
import { Send } from "lucide-react";
import { FormStatusMessage } from "./FormStatusMessage";

interface ContactFormData {
    name: string;
    email: string;
    message: string;
    interest: string;
}

interface ContactFormProps {
    formData: ContactFormData;
    isSubmitting: boolean;
    submitStatus: "idle" | "success" | "error";
    onSubmit: (e: React.FormEvent) => void;
    onChange: (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => void;
    onResetStatus: () => void;
}

export function ContactForm({
    formData,
    isSubmitting,
    submitStatus,
    onSubmit,
    onChange,
    onResetStatus,
}: ContactFormProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
        >
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">
                    Plan je gratis proefles
                </h2>

                {submitStatus !== "idle" && (
                    <FormStatusMessage status={submitStatus} onClose={onResetStatus} />
                )}

                <form onSubmit={onSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-300 text-sm font-semibold mb-2">
                            Naam *
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={onChange}
                            required
                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors"
                            placeholder="Je volledige naam"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-300 text-sm font-semibold mb-2">
                            Email *
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={onChange}
                            required
                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors"
                            placeholder="je@email.com"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-300 text-sm font-semibold mb-2">
                            Interesse in *
                        </label>
                        <select
                            name="interest"
                            value={formData.interest}
                            onChange={onChange}
                            required
                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600 transition-colors"
                        >
                            <option value="gi">Gi Jiu-Jitsu</option>
                            <option value="nogi">No-Gi Jiu-Jitsu</option>
                            <option value="wrestling">Freestyle Wrestling</option>
                            <option value="all">Alle disciplines</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-300 text-sm font-semibold mb-2">
                            Bericht (optioneel)
                        </label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={onChange}
                            rows={4}
                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors resize-none"
                            placeholder="Eventuele vragen of opmerkingen..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <svg
                                    className="animate-spin h-5 w-5 text-white"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    ></circle>
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    ></path>
                                </svg>
                                <span>Verzenden...</span>
                            </>
                        ) : (
                            <>
                                <Send className="h-5 w-5" />
                                <span>Verstuur Bericht</span>
                            </>
                        )}
                    </button>
                </form>
            </div>
        </motion.div>
    );
}
