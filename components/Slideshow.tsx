"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SlideshowProps {
  images: string[];
  title?: string;
  description?: string;
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

export function Slideshow({
  images,
  title,
  description,
  autoPlay = true,
  interval = 5000,
  className = "",
}: SlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay || images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, images.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (images.length === 0) {
    return (
      <div
        className={`bg-zinc-900 flex items-center justify-center ${className}`}
      >
        <p className="text-gray-500">Geen afbeeldingen</p>
      </div>
    );
  }

  return (
    <div className={`relative group mx-auto max-w-4xl ${className}`}>
      {/* Main Image */}
      <div className="relative overflow-hidden rounded-xl aspect-video bg-zinc-900">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Title and Description Overlay */}
        {(title || description) && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none">
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
              {title && (
                <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
                  {title}
                </h3>
              )}
              {description && (
                <p className="text-sm md:text-lg text-gray-200 drop-shadow-lg max-w-3xl">
                  {description}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4 md:h-6 md:w-6 text-white" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4 md:h-6 md:w-6 text-white" />
            </button>
          </>
        )}

        {/* Slide Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-2 md:bottom-4 right-2 md:right-4 bg-black/70 px-3 py-1 rounded-full">
            <span className="text-white text-xs md:text-sm font-medium">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
        )}
      </div>

      {/* Dots Indicator */}
      {images.length > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? "bg-red-600 w-6"
                  : "bg-zinc-700 hover:bg-zinc-600"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
