"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield } from "lucide-react";
import { NAVIGATION } from "@/lib/constants";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    isAdminMode?: boolean;
    onAdminLogout?: () => void;
}

export function MobileMenu({ isOpen, onClose, isAdminMode, onAdminLogout }: MobileMenuProps) {
    const pathname = usePathname();

    if (!isOpen) return null;

    return (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-black/98 backdrop-blur-lg border-b border-white/10">
            <div className="px-4 py-6 space-y-3">
                {isAdminMode && onAdminLogout && (
                    <button
                        onClick={() => {
                            onAdminLogout();
                            onClose();
                        }}
                        className="w-full flex items-center justify-center gap-1.5 bg-green-600/20 border border-green-600/30 text-green-400 px-3 py-2 rounded-md font-medium text-xs mb-2"
                    >
                        <Shield className="h-3 w-3" />
                        Trainer Mode (Klik om uit te loggen)
                    </button>
                )}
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
