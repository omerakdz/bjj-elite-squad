"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield } from "lucide-react";
import { SITE_CONFIG, NAVIGATION } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";
import { useAdmin } from "@/contexts/AdminContext";
import { TrainingBreakBanner } from "../Shared/TrainingBreakBanner";

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();
    const { isAdminMode, setIsAdminMode } = useAdmin();

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleAdminLogout = () => {
        setIsAdminMode(false);
        sessionStorage.removeItem("adminMode");
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
            <TrainingBreakBanner />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group shrink-0">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-red-600/20 group-hover:ring-red-600/40 transition-all">
                            <img
                                src="/images/bjj-elite-squad-logo.jpg"
                                alt="BJJ Elite Squad Logo"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white tracking-tight">
                                {SITE_CONFIG.name}
                            </span>
                            <span className="text-xs text-gray-400 tracking-wide">
                                Elite Training
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {NAVIGATION.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${pathname === item.href
                                    ? "bg-red-600 text-white"
                                    : "text-gray-300 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button Desktop + Admin Badge */}
                    <div className="hidden md:flex items-center gap-3">
                        {mounted && isAdminMode && (
                            <button
                                onClick={handleAdminLogout}
                                className="flex items-center gap-1.5 bg-green-600/20 border border-green-600/30 hover:bg-green-600/30 text-green-400 px-2.5 py-1.5 rounded-md font-medium transition-all duration-200 text-xs shrink-0"
                            >
                                <Shield className="h-3 w-3" />
                                Trainer
                            </button>
                        )}
                        <Link
                            href="/contact"
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 hover:scale-105 shrink-0"
                        >
                            Gratis Proefles
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <MobileMenu
                isOpen={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                isAdminMode={mounted && isAdminMode}
                onAdminLogout={handleAdminLogout}
            />
        </nav>
    );
}
