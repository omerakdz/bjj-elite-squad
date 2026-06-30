"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { Lightbox } from "./Lightbox";

interface GalleryImage {
    id: number;
    image_url: string;
    caption: string | null;
    order_index: number;
}

interface AlbumViewProps {
    title: string;
    description: string | null;
    images: GalleryImage[];
    onClose: () => void;
}

export function AlbumView({ title, description, images, onClose }: AlbumViewProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [imageLoadStates, setImageLoadStates] = useState<{ [key: number]: boolean }>({});

    const handleImageLoad = (imageId: number) => {
        setImageLoadStates((prev) => ({ ...prev, [imageId]: true }));
    };

    const openLightbox = (index: number) => {
        setLightboxIndex(index);
    };

    const closeLightbox = () => {
        setLightboxIndex(null);
    };

    return (
        <>
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-40 bg-zinc-950 overflow-y-auto"
                >
                    {/* Header */}
                    <div className="sticky top-0 z-30 bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-800">
                        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
                            <div className="flex items-center justify-between">
                                <button
                                    onClick={onClose}
                                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                                >
                                    <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                                    <span className="hidden md:inline">Terug naar galerij</span>
                                </button>

                                <button
                                    onClick={onClose}
                                    className="p-2 text-gray-400 hover:text-white transition-colors md:hidden"
                                    aria-label="Sluiten"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            <div className="mt-4">
                                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                                    {title}
                                </h1>
                                {description && (
                                    <p className="text-gray-400 text-sm md:text-base max-w-3xl">
                                        {description}
                                    </p>
                                )}
                                <p className="text-gray-500 text-sm mt-2">
                                    {images.length} {images.length === 1 ? "foto" : "foto's"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Photo Grid */}
                    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
                        {images.length === 0 ? (
                            <div className="text-center text-gray-500 py-12">
                                <ImageIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
                                <p className="text-xl">Geen foto's in dit album</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                                {images.map((image, index) => (
                                    <motion.div
                                        key={image.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.05, duration: 0.3 }}
                                        className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg bg-zinc-900"
                                        onClick={() => openLightbox(index)}
                                    >
                                        {/* Loading skeleton */}
                                        {!imageLoadStates[image.id] && (
                                            <div className="absolute inset-0 bg-zinc-800 animate-pulse" />
                                        )}

                                        {/* Image */}
                                        <img
                                            src={image.image_url}
                                            alt={image.caption || `Foto ${index + 1}`}
                                            className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-110 ${imageLoadStates[image.id] ? "opacity-100" : "opacity-0"
                                                }`}
                                            onLoad={() => handleImageLoad(image.id)}
                                            loading="lazy"
                                        />

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300">
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                                                    <ImageIcon className="h-6 w-6 text-white" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Caption on hover (desktop only) */}
                                        {image.caption && (
                                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                                                <p className="text-white text-xs line-clamp-2">
                                                    {image.caption}
                                                </p>
                                            </div>
                                        )}

                                        {/* Photo number badge */}
                                        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <span className="text-white text-xs font-medium">
                                                {index + 1}
                                            </span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Back to top button (appears after scrolling) */}
                    <div className="fixed bottom-6 right-6 z-20">
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            className="bg-red-600 hover:bg-red-700 text-white p-3 md:p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                            aria-label="Terug naar boven"
                        >
                            <ArrowLeft className="h-5 w-5 md:h-6 md:w-6 rotate-90" />
                        </button>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Lightbox */}
            {lightboxIndex !== null && (
                <Lightbox
                    images={images.map((img) => img.image_url)}
                    currentIndex={lightboxIndex}
                    onNavigate={setLightboxIndex}
                    onClose={closeLightbox}
                    captions={images.map((img) => img.caption)}
                />
            )}
        </>
    );
}
