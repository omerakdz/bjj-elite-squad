"use client";

import { useState, useEffect } from "react";
import { Upload, Loader2 } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";
import { X, Save, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Fighter } from "@/types";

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
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>("");
    const [isUploading, setIsUploading] = useState(false);
    const { getAuthHeaders } = useAdmin();

    // Reset form when fighter changes or modal opens
    useEffect(() => {
        if (fighter && isOpen) {
            setFormData({
                name: fighter.name,
                age: fighter.age,
                belt: fighter.belt,
                weightClass: fighter.weightClass,
                specialty: fighter.specialty,
                image: fighter.image,
            });
            setImagePreview(fighter.image || "");
            setImageFile(null);
            setError("");
        }
    }, [fighter, isOpen]);

    // Handle image file change
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!fighter) return;
        setIsUploading(true);
        try {
            let imageUrl = formData.image || "";
            // Upload image if changed
            if (imageFile) {
                const uploadFormData = new FormData();
                uploadFormData.append("file", imageFile);
                uploadFormData.append("bucket", "fighters");
                uploadFormData.append("path", `${category}/${Date.now()}_${imageFile.name}`);

                const uploadResponse = await fetch("/api/upload", {
                    method: "POST",
                    headers: getAuthHeaders(),
                    body: uploadFormData,
                });
                if (!uploadResponse.ok) {
                    throw new Error("Failed to upload image");
                }
                const uploadData = await uploadResponse.json();
                imageUrl = uploadData.url;
            }
            // Call the parent's onSave callback which handles Supabase
            onSave(fighter.id, { ...formData, image: imageUrl });
            onClose();
        } catch (err) {
            setError("Er ging iets mis bij het opslaan");
        } finally {
            setIsUploading(false);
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
                        className="fixed inset-0 bg-black/80 z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-mat border border-line rounded-[2px] w-full max-w-md max-h-[90vh] overflow-y-auto"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-line">
                                <h2 className="display text-3xl">Bewerk Profiel</h2>
                                <button
                                    onClick={onClose}
                                    className="text-steel hover:text-white transition-colors"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {/* Image Upload */}
                                    <div>
                                        <label className="block text-sm font-medium text-steel mb-2">
                                            Foto
                                        </label>
                                        <div className="flex items-center gap-4">
                                            {imagePreview && (
                                                <div className="w-24 h-24 rounded-[2px] overflow-hidden border-2 border-[#777]">
                                                    <img
                                                        src={imagePreview}
                                                        alt="Preview"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            )}
                                            <label className="flex-1 flex flex-col items-center justify-center px-4 py-6 bg-black border-2 border-dashed border-[#777] rounded-[2px] cursor-pointer hover:border-white transition-colors">
                                                <Upload className="h-8 w-8 text-steel mb-2" />
                                                <span className="text-sm text-steel">
                                                    Klik om foto te uploaden
                                                </span>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                    className="hidden"
                                                />
                                            </label>
                                        </div>
                                    </div>

                                    {/* Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-steel mb-2">
                                            Naam
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name || ""}
                                            onChange={(e) => handleInputChange("name", e.target.value)}
                                            className="w-full px-4 py-2 bg-black border border-[#777] rounded-[2px] text-white focus:border-white"
                                            required
                                        />
                                    </div>

                                    {/* Age */}
                                    <div>
                                        <label className="block text-sm font-medium text-steel mb-2">
                                            Leeftijd
                                        </label>
                                        <input
                                            type="number"
                                            value={formData.age || ""}
                                            onChange={(e) => handleInputChange("age", parseInt(e.target.value))}
                                            className="w-full px-4 py-2 bg-black border border-[#777] rounded-[2px] text-white focus:border-white"
                                            required
                                            min="1"
                                            max="100"
                                        />
                                    </div>

                                    {/* Belt */}
                                    <div>
                                        <label className="block text-sm font-medium text-steel mb-2">
                                            Belt
                                        </label>
                                        <select
                                            value={formData.belt || ""}
                                            onChange={(e) => handleInputChange("belt", e.target.value)}
                                            className="w-full px-4 py-2 bg-black border border-[#777] rounded-[2px] text-white focus:border-white"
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
                                        <label className="block text-sm font-medium text-steel mb-2">
                                            Gewichtsklasse
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.weightClass || ""}
                                            onChange={(e) => handleInputChange("weightClass", e.target.value)}
                                            placeholder="bijv. 70kg"
                                            className="w-full px-4 py-2 bg-black border border-[#777] rounded-[2px] text-white focus:border-white"
                                            required
                                        />
                                    </div>

                                    {/* Specialty */}
                                    <div>
                                        <label className="block text-sm font-medium text-steel mb-2">
                                            Specialiteit
                                        </label>
                                        <select
                                            value={formData.specialty || ""}
                                            onChange={(e) => handleInputChange("specialty", e.target.value)}
                                            className="w-full px-4 py-2 bg-black border border-[#777] rounded-[2px] text-white focus:border-white"
                                            required
                                        >
                                            <option value="Gi">Gi</option>
                                            <option value="No-Gi">No-Gi</option>
                                            <option value="Gi & No-Gi">Gi & No-Gi</option>
                                        </select>
                                    </div>

                                    {error && (
                                        <div className="flex items-center gap-2 text-[#ff5a5f] text-sm bg-mat border border-belt rounded-[2px] p-3">
                                            <AlertCircle className="h-4 w-4 shrink-0" />
                                            <span>{error}</span>
                                        </div>
                                    )}

                                    {/* Buttons */}
                                    <div className="flex gap-3 pt-4">
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="flex-1 bg-line hover:bg-[#444] text-white font-semibold px-6 py-3 rounded-[2px] transition-colors"
                                            disabled={isUploading}
                                        >
                                            Annuleer
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 bg-belt hover:bg-belt-dark text-white font-semibold px-6 py-3 rounded-[2px] transition-colors flex items-center justify-center gap-2"
                                            disabled={isUploading}
                                        >
                                            {isUploading ? (
                                                <>
                                                    <Loader2 className="h-5 w-5 animate-spin" />
                                                    Bezig...
                                                </>
                                            ) : (
                                                <>
                                                    <Save className="h-5 w-5" />
                                                    Opslaan
                                                </>
                                            )}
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
