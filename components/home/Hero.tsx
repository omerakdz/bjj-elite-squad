"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useEffect, useState } from "react";

const HERO_IMAGES = [
  "/images/group-photos/group-picture1.jpg",
  "/images/group-photos/group2.jpeg",
  "/images/group-photos/group1.jpeg",
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide((slide) => (slide + 1) % HERO_IMAGES.length), 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-black px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-red-500">Brazilian Jiu-Jitsu · Lier & Hoboken</p>
          <h1 className="max-w-xl text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-8xl">Train hard.<br /><span className="text-red-600">Stay humble.</span></h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-zinc-400">{SITE_CONFIG.tagline}. Een sterke club voor beginners, wedstrijdvechters en iedereen die beter wil leren bewegen.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="group inline-flex items-center justify-center gap-2 bg-red-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-red-700">Plan een proefles <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <Link href="/schedule" className="inline-flex items-center justify-center gap-2 border border-zinc-700 px-6 py-3.5 font-semibold text-white transition-colors hover:border-zinc-400"><CalendarDays className="h-4 w-4" /> Bekijk het schema</Link>
          </div>
          <div className="mt-12 flex gap-8 border-t border-zinc-800 pt-6 text-sm text-zinc-400"><span><strong className="mr-2 text-white">6×</strong> per week trainen</span><span><strong className="mr-2 text-white">30+</strong> actieve leden</span></div>
        </motion.div>

        <div className="relative min-h-[420px] overflow-hidden sm:min-h-[560px]">
          <AnimatePresence mode="wait">
            <motion.div key={currentSlide} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0">
              <Image src={HERO_IMAGES[currentSlide]} alt="BJJ Elite Squad tijdens training" fill priority={currentSlide === 0} sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-l-2 border-red-600 pl-4"><p className="text-sm font-medium text-white">Iedereen begint ergens.</p><div className="flex gap-1.5">{HERO_IMAGES.map((_, index) => <span key={index} className={`h-1 w-7 ${index === currentSlide ? "bg-red-600" : "bg-white/40"}`} />)}</div></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
