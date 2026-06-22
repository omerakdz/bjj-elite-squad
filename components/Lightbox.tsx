"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

interface LightboxProps {
    images: string[];
    initialIndex: number;
    onClose: () => void;
    captions?: (string | null)[];
}

export function Lightbox({ images, initialIndex, onClose, captions }: LightboxProps) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [isZoomed, setIsZoomed] = useState(false);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") goToPrevious();
            if (e.key === "ArrowRight") goToNext();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [currentIndex]);

    // Prevent body scroll when lightbox is open
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
        setIsZoomed(false);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setIsZoomed(false);
    };

    const toggleZoom = () => {
        setIsZoomed(!isZoomed);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
                onClick={onClose}
            >
                {/* Header */}
                <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent">
                    <div className="flex items-center justify-between p-4 md:p-6">
                        <div className="flex items-center gap-4">
                            <span className="text-white font-semibold text-lg">
                                {currentIndex + 1} / {images.length}
                            </span>
                            {captions?.[currentIndex] && (
                                <span className="text-gray-300 text-sm hidden md:block">
                                    {captions[currentIndex]}
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            {/* Zoom Toggle */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleZoom();
                                }}
                                className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                                aria-label={isZoomed ? "Zoom uit" : "Zoom in"}
                            >
                                {isZoomed ? (
                                    <ZoomOut className="h-5 w-5 md:h-6 md:w-6 text-white" />
                                ) : (
                                    <ZoomIn className="h-5 w-5 md:h-6 md:w-6 text-white" />
                                )}
                            </button>

                            {/* Close Button */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onClose();
                                }}
                                className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                                aria-label="Sluiten"
                            >
                                <X className="h-5 w-5 md:h-6 md:w-6 text-white" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Image Container */}
                <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8 pt-24 pb-24">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className={`relative max-w-full max-h-full flex items-center justify-center ${isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                                }`}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleZoom();
                            }}
                        >
                            <img
                                src={images[currentIndex]}
                                alt={`Foto ${currentIndex + 1}`}
                                className={`max-w-full max-h-full object-contain select-none transition-transform duration-300 ${isZoomed ? "scale-150 md:scale-200" : "scale-100"
                                    }`}
                                style={{ maxHeight: "calc(100vh - 12rem)" }}
                                draggable={false}
                            />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Navigation Buttons */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToPrevious();
                            }}
                            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-2 md:p-4 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-200 z-50 group"
                            aria-label="Vorige foto"
                        >
                            <ChevronLeft className="h-6 w-6 md:h-8 md:w-8 text-white group-hover:scale-110 transition-transform" />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToNext();
                            }}
                            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-2 md:p-4 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-200 z-50 group"
                            aria-label="Volgende foto"
                        >
                            <ChevronRight className="h-6 w-6 md:h-8 md:w-8 text-white group-hover:scale-110 transition-transform" />
                        </button>
                    </>
                )}

                {/* Bottom Caption (Mobile) */}
                {captions?.[currentIndex] && (
                    <div className="absolute bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-black/80 to-transparent md:hidden">
                        <div className="p-4">
                            <p className="text-white text-sm text-center">
                                {captions[currentIndex]}
                            </p>
                        </div>
                    </div>
                )}

                {/* Thumbnail Strip */}
                {images.length > 1 && (
                    <div className="absolute bottom-4 left-0 right-0 z-50">
                        <div className="flex justify-center gap-2 px-4 overflow-x-auto max-w-full scrollbar-hide">
                            {images.slice(Math.max(0, currentIndex - 3), Math.min(images.length, currentIndex + 4)).map((img, idx) => {
                                const actualIndex = Math.max(0, currentIndex - 3) + idx;
                                return (
                                    <button
                                        key={actualIndex}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setCurrentIndex(actualIndex);
                                            setIsZoomed(false);
                                        }}
                                        className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${actualIndex === currentIndex
                                                ? "border-red-500 scale-110 shadow-lg shadow-red-500/50"
                                                : "border-white/20 hover:border-white/40 opacity-60 hover:opacity-100"
                                            }`}
                                    >
                                        <img
                                            src={img}
                                            alt={`Thumbnail ${actualIndex + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Keyboard Hints */}
                <div className="hidden md:block absolute bottom-4 left-4 z-50">
                    <div className="bg-black/60 rounded-lg px-3 py-2 text-xs text-gray-300 space-y-1">
                        <div>← → Navigeren</div>
                        <div>ESC Sluiten</div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
