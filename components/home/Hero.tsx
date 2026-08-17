"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useState, useEffect, useRef } from "react";
import { TrainingBreakBanner } from "../Shared/TrainingBreakBanner";

const HERO_IMAGES = [
    "/images/group-photos/group-picture1.jpg",
    "/images/group-photos/group2.jpeg",
    "/images/group-photos/group1.jpeg",
    "/images/group-photos/group3.jpeg",
];

export function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Check if mobile on mount
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Parallax scroll effect - the image moves slower than the scroll
    // Disable parallax on mobile to prevent over-zooming
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], isMobile ? [0, 0] : [0, 400]);
    const scale = useTransform(scrollY, [0, 1000], isMobile ? [1, 1] : [1, 1.2]);
    const opacity = useTransform(scrollY, [0, 600], [1, 0]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
            {/* Background Image with Parallax Effect */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{ y, scale }}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={HERO_IMAGES[currentSlide]}
                            alt={`BJJ Elite Squad training - ${currentSlide === 0 ? 'Groepsfoto team' : currentSlide === 1 ? 'Team tijdens training' : currentSlide === 2 ? 'Groepsfoto academy' : 'Team event'}`}
                            fill
                            priority={currentSlide === 0} // Priority only for first image
                            quality={85}
                            sizes="100vw"
                            className="object-cover"
                            style={{
                                objectPosition: isMobile ? 'center 30%' : 'center center'
                            }}
                        />
                    </motion.div>
                </AnimatePresence>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 z-10" />
            </motion.div>

            {/* Content with fade on scroll */}
            <motion.div
                className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center"
                style={{ opacity }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-8"
                    >
                        <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                        <span className="text-red-500 text-sm font-medium">
                            Premium BJJ Training in Lier
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
                    >
                        {SITE_CONFIG.name}
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-400 mb-4 font-light tracking-wide"
                    >
                        {SITE_CONFIG.tagline}
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto"
                    >
                        Train met de beste. Word sterker, technischer en mentaal onbreekbaar.
                        Voor beginners tot gevorderden.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link
                            href="/contact"
                            className="group bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 hover:scale-105 flex items-center space-x-2 shadow-lg shadow-red-600/50"
                        >
                            <span>Start je gratis proefles</span>
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                            href="/schedule"
                            className="group bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center space-x-2"
                        >
                            <Play className="h-5 w-5" />
                            <span>Bekijk Schema</span>
                        </Link>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto"
                    >
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white mb-2">5+</div>
                            <div className="text-sm text-gray-400">Jaar Ervaring</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white mb-2">30+</div>
                            <div className="text-sm text-gray-400">Actieve Members</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white mb-2">6x</div>
                            <div className="text-sm text-gray-400">Per Week</div>
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator - also fades on scroll */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
                style={{ opacity }}
            >
                <div className="flex flex-col items-center gap-2">
                    <span className="text-gray-400 text-sm font-medium">Scroll voor meer</span>
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1.5 h-2.5 bg-red-500 rounded-full"
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
