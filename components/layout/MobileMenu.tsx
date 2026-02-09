"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION } from "@/lib/constants";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    const pathname = usePathname();

    if (!isOpen) return null;

    return (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-black/98 backdrop-blur-lg border-b border-white/10">
            <div className="px-4 py-6 space-y-3">
                {NAVIGATION.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        onClick={onClose}
                        className={`block px-4 py-3 rounded-lg font-medium transition-all ${pathname === item.href
                                ? "bg-red-600 text-white"
                                : "text-gray-300 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        {item.name}
                    </Link>
                ))}
                <Link
                    href="/contact"
                    onClick={onClose}
                    className="block bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold text-center transition-all mt-4"
                >
                    Gratis Proefles
                </Link>
            </div>
        </div>
    );
}
