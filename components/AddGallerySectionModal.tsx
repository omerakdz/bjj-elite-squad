"use client";

import { useState } from "react";
import { X, Plus, Upload, Loader2, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useAdmin } from "@/contexts/AdminContext";
import { debugLog } from "@/components/DebugLogger";

interface AddGallerySectionModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export function AddGallerySectionModal({
  onClose,
  onSuccess,
}: AddGallerySectionModalProps) {
  const { getAuthHeaders } = useAdmin();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setImageFiles((prev) => [...prev, ...files]);

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setError("");

    try {
      debugLog.info("🚀 Start galerij sectie upload");
      debugLog.info("Auth headers gecontroleerd", getAuthHeaders());

      // Upload all images
      const imageUrls = await Promise.all(
        imageFiles.map(async (file, index) => {
          debugLog.info(`📤 Upload foto ${index + 1}/${imageFiles.length}: ${file.name}`);

          const uploadFormData = new FormData();
          uploadFormData.append("file", file);
          uploadFormData.append("bucket", "gallery");
          uploadFormData.append("path", `${Date.now()}_${file.name}`);

          const authHeaders = getAuthHeaders();
          debugLog.info("Auth headers voor upload:", authHeaders);

          const uploadResponse = await fetch("/api/upload", {
            method: "POST",
            headers: authHeaders,
            body: uploadFormData,
          });

          debugLog.info(`Response status: ${uploadResponse.status} ${uploadResponse.statusText}`);

          if (!uploadResponse.ok) {
            // Try to get error as JSON first
            let errorData;
            let errorText;
            try {
              const clonedResponse = uploadResponse.clone();
              errorText = await clonedResponse.text();
              debugLog.info("Raw response:", errorText);
              errorData = JSON.parse(errorText);
            } catch {
              errorData = { error: errorText || "Onbekende fout" };
            }

            const errorMessage = `Status ${uploadResponse.status}: ${errorData.error || errorText || uploadResponse.statusText}`;
            debugLog.error(`❌ Upload mislukt voor ${file.name}`, {
              status: uploadResponse.status,
              statusText: uploadResponse.statusText,
              error: errorData,
              headers: Object.fromEntries(uploadResponse.headers.entries())
            });
            throw new Error(errorMessage);
          }

          const uploadData = await uploadResponse.json();
          debugLog.success(`✅ Foto ${index + 1} geüpload: ${file.name}`);
          return { url: uploadData.url };
        }),
      );

      debugLog.info("📋 Alle foto's geüpload, sectie aanmaken...");

      // Create gallery section
      const response = await fetch("/api/gallery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders()
        },
        body: JSON.stringify({
          title,
          description,
          images: imageUrls,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        debugLog.error("❌ Kon galerij sectie niet aanmaken", errorData);
        throw new Error(errorData.error || "Kon galerij sectie niet aanmaken");
      }

      debugLog.success("🎉 Galerij sectie succesvol aangemaakt!");

      onSuccess();
      onClose();

      // Reset form
      setTitle("");
      setDescription("");
      setImageFiles([]);
      setImagePreviews([]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Er ging iets mis bij het toevoegen van de galerij sectie";
      setError(errorMessage);
      debugLog.error("💥 Gallery upload error", err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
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
              Nieuwe Galerij Sectie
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
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Titel *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="bijv. Training Sessie 2024"
                  className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Beschrijving (optioneel)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Beschrijving van deze galerij..."
                  rows={3}
                  className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-red-600"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Foto's * (meerdere selecteren mogelijk)
                </label>
                <label className="flex flex-col items-center justify-center px-4 py-8 bg-zinc-800 border-2 border-dashed border-zinc-700 rounded-lg cursor-pointer hover:border-red-600/50 transition-colors">
                  <Upload className="h-12 w-12 text-gray-400 mb-3" />
                  <span className="text-sm text-gray-400 text-center">
                    Klik om foto's te uploaden
                    <br />
                    <span className="text-xs text-gray-500">
                      Je kan meerdere foto's tegelijk selecteren
                    </span>
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Image Previews */}
              {imagePreviews.length > 0 && (
                <div className="grid grid-cols-3 gap-4">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg border-2 border-zinc-700"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3 text-white" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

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
                  disabled={isUploading || imageFiles.length === 0}
                  className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Uploaden...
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
  );
}
