"use client";

import { useState } from "react";
import { X, Plus, Upload, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAdmin } from "@/contexts/AdminContext";

interface AddFighterModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: "kids" | "adults";
  onSuccess: () => void;
}

export function AddFighterModal({
  isOpen,
  onClose,
  category,
  onSuccess,
}: AddFighterModalProps) {
  const { getAuthHeaders } = useAdmin();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    belt: "",
    weightClass: "",
    specialty: "Gi",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const beltOptions =
    category === "kids"
      ? ["Grey Belt", "Grey-White Belt", "Grey-Black Belt", "Yellow Belt", "Orange Belt", "Green Belt"]
      : ["White Belt", "Blue Belt", "Purple Belt", "Brown Belt", "Black Belt"];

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setError("");

    try {
      let imageUrl = "";

      // Upload image if provided
      if (imageFile) {
        const uploadFormData = new FormData();
        uploadFormData.append("file", imageFile);
        uploadFormData.append("bucket", "fighters");
        uploadFormData.append(
          "path",
          `${category}/${Date.now()}_${imageFile.name}`,
        );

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

      // Add fighter
      const response = await fetch("/api/fighters/add", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          ...getAuthHeaders()
        },
        body: JSON.stringify({
          category,
          data: {
            ...formData,
            age: parseInt(formData.age),
            image: imageUrl,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add fighter");
      }

      onSuccess();
      onClose();
      
      // Reset form
      setFormData({
        name: "",
        age: "",
        belt: beltOptions[0],
        weightClass: "",
        specialty: "Gi",
      });
      setImageFile(null);
      setImagePreview("");
    } catch (err) {
      setError("Er ging iets mis bij het toevoegen van de fighter");
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-6 border-b border-zinc-800">
                <h2 className="text-2xl font-bold text-white">
                  Nieuwe Fighter Toevoegen
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Foto
                    </label>
                    <div className="flex items-center gap-4">
                      {imagePreview && (
                        <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-zinc-700">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <label className="flex-1 flex flex-col items-center justify-center px-4 py-6 bg-zinc-800 border-2 border-dashed border-zinc-700 rounded-lg cursor-pointer hover:border-red-600/50 transition-colors">
                        <Upload className="h-8 w-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-400">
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

                  <div className="grid grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Naam *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                        required
                      />
                    </div>

                    {/* Age */}
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Leeftijd *
                      </label>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) =>
                          setFormData({ ...formData, age: e.target.value })
                        }
                        className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                        required
                        min="1"
                        max="100"
                      />
                    </div>

                    {/* Weight Class */}
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Gewichtsklasse *
                      </label>
                      <input
                        type="text"
                        value={formData.weightClass}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            weightClass: e.target.value,
                          })
                        }
                        placeholder="bijv. 70kg"
                        className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                        required
                      />
                    </div>

                    {/* Belt */}
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Belt *
                      </label>
                      <select
                        value={formData.belt}
                        onChange={(e) =>
                          setFormData({ ...formData, belt: e.target.value })
                        }
                        className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                        required
                      >
                        <option value="">Kies belt</option>
                        {beltOptions.map((belt) => (
                          <option key={belt} value={belt}>
                            {belt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Specialty */}
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Specialiteit *
                      </label>
                      <select
                        value={formData.specialty}
                        onChange={(e) =>
                          setFormData({ ...formData, specialty: e.target.value })
                        }
                        className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                        required
                      >
                        <option value="Gi">Gi</option>
                        <option value="No-Gi">No-Gi</option>
                        <option value="Gi & No-Gi">Gi & No-Gi</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <div className="text-red-500 text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                      {error}
                    </div>
                  )}

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      disabled={isUploading}
                      className="flex-1 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                    >
                      Annuleer
                    </button>
                    <button
                      type="submit"
                      disabled={isUploading}
                      className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      {isUploading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Bezig...
                        </>
                      ) : (
                        <>
                          <Plus className="h-5 w-5" />
                          Toevoegen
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
