"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, NAVIGATION } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";
import { useAdmin } from "@/contexts/AdminContext";
import { useToday } from "@/hooks/useNow";

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const { isAdminMode, setIsAdminMode } = useAdmin();
    const isClient = useToday() !== null;
    const showAdmin = isClient && isAdminMode;

    const handleAdminLogout = () => {
        setIsAdminMode(false);
        sessionStorage.removeItem("adminMode");
    };

    return (
        <nav aria-label="Hoofdnavigatie" className="fixed inset-x-0 top-0 z-50 bg-black">
            <div className="mx-auto flex h-20 max-w-[1680px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
                <Link href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                    <Image src="/images/logo.svg" alt="" width={60} height={60} unoptimized className="size-12 sm:size-15" />
                    <span className="display text-[min(1.7rem,6.6vw)] whitespace-nowrap">{SITE_CONFIG.name}</span>
                </Link>

                <div className="hidden items-center gap-7 xl:flex">
                    {NAVIGATION.filter((item) => item.href !== "/").map((item) => {
                        const isActive =
                            pathname === item.href || pathname.startsWith(`${item.href}/`);
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                className="nav-link"
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                    {showAdmin && (
                        <button
                            onClick={handleAdminLogout}
                            className="cursor-pointer text-sm font-semibold underline"
                        >
                            Trainer uitloggen
                        </button>
                    )}
                    <Link href="/contact" className="btn btn-red min-h-12 text-[0.95rem] whitespace-nowrap">
                        Gratis proefles
                    </Link>
                </div>

                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="wide min-h-11 cursor-pointer px-2 xl:hidden"
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobiel-menu"
                >
                    {mobileMenuOpen ? "Sluiten" : "Menu"}
                </button>
            </div>

            {/* Fills up with belt red while you scroll down the page. */}
            <div className="h-[3px] bg-line" aria-hidden="true">
                <div className="progress h-full bg-belt" />
            </div>

            <MobileMenu
                isOpen={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                isAdminMode={showAdmin}
                onAdminLogout={handleAdminLogout}
            />
        </nav>
    );
}
