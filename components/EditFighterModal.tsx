"use client";

import { useState, useEffect } from "react";
import { X, Save, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Fighter {
    id: number;
    name: string;
    age: number;
    belt: string;
    weightClass: string;
    specialty: string;
    image: string;
}

interface EditFighterModalProps {
    fighter: Fighter | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (fighterId: number, updatedData: Partial<Fighter>) => void;
    category: "kids" | "adults";
}

export function EditFighterModal({
    fighter,
    isOpen,
    onClose,
    onSave,
    category,
}: EditFighterModalProps) {
    const [error, setError] = useState("");
    const [formData, setFormData] = useState<Partial<Fighter>>({});

    // Reset form when fighter changes or modal opens
    useEffect(() => {
        if (fighter && isOpen) {
            setFormData({
                name: fighter.name,
                age: fighter.age,
                belt: fighter.belt,
                weightClass: fighter.weightClass,
                specialty: fighter.specialty,
            });
            setError("");
        }
    }, [fighter, isOpen]);

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!fighter) return;

        try {
            // Call the parent's onSave callback which handles Supabase
            onSave(fighter.id, formData);
            onClose();
        } catch (err) {
            setError("Er ging iets mis bij het opslaan");
        }
    };

    const handleInputChange = (field: keyof Fighter, value: string | number) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    if (!fighter) return null;

    const beltOptions =
        category === "kids"
            ? ["Grey Belt", "Grey-White Belt", "Grey-Black Belt", "Yellow Belt", "Orange Belt", "Green Belt"]
            : ["White Belt", "Blue Belt", "Purple Belt", "Brown Belt", "Black Belt"];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
                                <h2 className="text-2xl font-bold text-white">Bewerk Profiel</h2>
                                <button
                                    onClick={onClose}
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {/* Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Naam
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name || ""}
                                            onChange={(e) => handleInputChange("name", e.target.value)}
                                            className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                                            required
                                        />
                                    </div>

                                    {/* Age */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Leeftijd
                                        </label>
                                        <input
                                            type="number"
                                            value={formData.age || ""}
                                            onChange={(e) => handleInputChange("age", parseInt(e.target.value))}
                                            className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                                            required
                                            min="1"
                                            max="100"
                                        />
                                    </div>

                                    {/* Belt */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Belt
                                        </label>
                                        <select
                                            value={formData.belt || ""}
                                            onChange={(e) => handleInputChange("belt", e.target.value)}
                                            className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                                            required
                                        >
                                            {beltOptions.map((belt) => (
                                                <option key={belt} value={belt}>
                                                    {belt}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Weight Class */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Gewichtsklasse
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.weightClass || ""}
                                            onChange={(e) => handleInputChange("weightClass", e.target.value)}
                                            placeholder="bijv. 70kg"
                                            className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                                            required
                                        />
                                    </div>

                                    {/* Specialty */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Specialiteit
                                        </label>
                                        <select
                                            value={formData.specialty || ""}
                                            onChange={(e) => handleInputChange("specialty", e.target.value)}
                                            className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                                            required
                                        >
                                            <option value="Gi">Gi</option>
                                            <option value="No-Gi">No-Gi</option>
                                            <option value="Gi & No-Gi">Gi & No-Gi</option>
                                        </select>
                                    </div>

                                    {error && (
                                        <div className="flex items-center gap-2 text-red-500 text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                                            <AlertCircle className="h-4 w-4 shrink-0" />
                                            <span>{error}</span>
                                        </div>
                                    )}

                                    {/* Buttons */}
                                    <div className="flex gap-3 pt-4">
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                                        >
                                            Annuleer
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                                        >
                                            <Save className="h-5 w-5" />
                                            Opslaan
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
