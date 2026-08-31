"use client";

import { useState } from "react";
import { X, Plus, Upload, Loader2, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useAdmin } from "@/contexts/AdminContext";
import { debugLog } from "@/components/DebugLogger";

interface AddGallerySectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddGallerySectionModal({
  isOpen,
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
  const [isCompressing, setIsCompressing] = useState(false);

  // Compress image to reduce file size
  const compressImage = async (file: File, maxSizeMB = 3): Promise<File> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Resize if too large (max 2000px on longest side)
          const maxDimension = 2000;
          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = (height / width) * maxDimension;
              width = maxDimension;
            } else {
              width = (width / height) * maxDimension;
              height = maxDimension;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);

          // Try different quality levels to stay under size limit
          const tryCompress = (quality: number) => {
            canvas.toBlob(
              (blob) => {
                if (!blob) {
                  reject(new Error('Compression failed'));
                  return;
                }

                const sizeMB = blob.size / 1024 / 1024;
                debugLog.info(`Gecomprimeerd naar ${sizeMB.toFixed(2)}MB (quality: ${quality})`);

                // If still too large and quality can be reduced, try again
                if (sizeMB > maxSizeMB && quality > 0.5) {
                  tryCompress(quality - 0.1);
                } else {
                  const compressedFile = new File([blob], file.name, {
                    type: 'image/jpeg',
                    lastModified: Date.now(),
                  });
                  resolve(compressedFile);
                }
              },
              'image/jpeg',
              quality
            );
          };

          tryCompress(0.85); // Start with 85% quality
        };
        img.onerror = () => reject(new Error('Failed to load image'));
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
    });
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setIsCompressing(true);
    setError("");
    debugLog.info(`📸 ${files.length} foto's geselecteerd, comprimeren...`);

    try {
      const compressedFiles: File[] = [];
      const previews: string[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const originalSizeMB = file.size / 1024 / 1024;

        debugLog.info(`Comprimeer ${file.name} (${originalSizeMB.toFixed(2)}MB)`);

        // Compress the image
        const compressed = await compressImage(file);
        const compressedSizeMB = compressed.size / 1024 / 1024;

        if (compressedSizeMB > 4) {
          debugLog.warning(`⚠️ ${file.name} blijft te groot (${compressedSizeMB.toFixed(2)}MB), probeer een kleinere foto`);
          setError(`${file.name} is te groot (${compressedSizeMB.toFixed(2)}MB zelfs na compressie). Kies een andere foto.`);
          continue; // Skip this file
        }

        debugLog.success(`✅ ${file.name}: ${originalSizeMB.toFixed(2)}MB → ${compressedSizeMB.toFixed(2)}MB`);

        compressedFiles.push(compressed);

        // Generate preview
        const reader = new FileReader();
        const preview = await new Promise<string>((resolve) => {
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(compressed);
        });
        previews.push(preview);
      }

      setImageFiles((prev) => [...prev, ...compressedFiles]);
      setImagePreviews((prev) => [...prev, ...previews]);

      if (compressedFiles.length > 0) {
        debugLog.success(`🎉 ${compressedFiles.length} foto${compressedFiles.length > 1 ? "'s" : ""} gecomprimeerd en klaar voor upload`);
      }

      if (compressedFiles.length < files.length) {
        const skipped = files.length - compressedFiles.length;
        setError(`${skipped} foto${skipped > 1 ? "'s" : ""} ${skipped > 1 ? "waren" : "was"} te groot en kon niet worden gecomprimeerd. Kies kleinere foto's.`);
      }
    } catch (err) {
      debugLog.error("❌ Fout bij comprimeren", err);
      setError("Fout bij het comprimeren van foto's");
    } finally {
      setIsCompressing(false);
    }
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
          const fileSizeMB = file.size / 1024 / 1024;

          // Final safety check - if still too large after compression, skip
          if (fileSizeMB > 4) {
            debugLog.error(`⚠️ Foto ${file.name} is nog steeds te groot (${fileSizeMB.toFixed(2)}MB), wordt overgeslagen`);
            throw new Error(`${file.name} is te groot (${fileSizeMB.toFixed(2)}MB). Max 4MB.`);
          }

          debugLog.info(`📤 Upload foto ${index + 1}/${imageFiles.length}: ${file.name} (${fileSizeMB.toFixed(2)}MB)`);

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

  if (!isOpen) return null;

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
                <label className={`flex flex-col items-center justify-center px-4 py-8 bg-zinc-800 border-2 border-dashed border-zinc-700 rounded-lg transition-colors ${isCompressing ? 'cursor-wait opacity-50' : 'cursor-pointer hover:border-red-600/50'
                  }`}>
                  {isCompressing ? (
                    <>
                      <Loader2 className="h-12 w-12 text-red-500 mb-3 animate-spin" />
                      <span className="text-sm text-gray-400 text-center">
                        Foto's comprimeren...
                        <br />
                        <span className="text-xs text-gray-500">
                          Dit kan even duren voor grote foto's
                        </span>
                      </span>
                    </>
                  ) : (
                    <>
                      <Upload className="h-12 w-12 text-gray-400 mb-3" />
                      <span className="text-sm text-gray-400 text-center">
                        Klik om foto's te uploaden
                        <br />
                        <span className="text-xs text-gray-500">
                          Foto's worden automatisch geoptimaliseerd
                        </span>
                      </span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    disabled={isCompressing || isUploading}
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
                  disabled={isUploading || isCompressing}
                  className="flex-1 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Annuleer
                </button>
                <button
                  type="submit"
                  disabled={isUploading || isCompressing || imageFiles.length === 0}
                  className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {isCompressing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Comprimeren...
                    </>
                  ) : isUploading ? (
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
