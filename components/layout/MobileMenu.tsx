"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
        <div
            id="mobiel-menu"
            className="menu-drop absolute inset-x-0 top-full flex h-[calc(100dvh-5.2rem)] flex-col overflow-y-auto bg-black px-5 pb-6 sm:px-8 xl:hidden"
        >
            <ul className="flex grow flex-col justify-evenly">
                {NAVIGATION.map((item) => (
                    <li key={item.name}>
                        <Link
                            href={item.href}
                            onClick={onClose}
                            aria-current={pathname === item.href ? "page" : undefined}
                            className="display block py-1.5 text-[clamp(2.2rem,min(7.2dvh,13.5vw),4.5rem)] aria-[current]:border-l-[12px] aria-[current]:border-belt aria-[current]:pl-4"
                        >
                            {item.name}
                        </Link>
                    </li>
                ))}
            </ul>
            <Link href="/contact" onClick={onClose} className="btn btn-red mt-4 w-full shrink-0">
                Gratis proefles
            </Link>
            {isAdminMode && onAdminLogout && (
                <button
                    onClick={() => {
                        onAdminLogout();
                        onClose();
                    }}
                    className="btn btn-line mt-3 w-full shrink-0"
                >
                    Trainer uitloggen
                </button>
            )}
        </div>
    );
}
