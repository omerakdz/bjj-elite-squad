"use client";

import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, NAVIGATION } from "@/lib/constants";
import { useState } from "react";
import { AdminPinModal } from "@/components/AdminPinModal";

export function Footer() {
    const currentYear = new Date().getFullYear();
    const [clickCount, setClickCount] = useState(0);
    const [showPinModal, setShowPinModal] = useState(false);
    const [lastClickTime, setLastClickTime] = useState(0);

    const handleLogoClick = () => {
        const now = Date.now();
        
        // Reset if more than 2 seconds passed since last click
        if (now - lastClickTime > 2000) {
            setClickCount(1);
        } else {
            setClickCount(prev => prev + 1);
        }
        
        setLastClickTime(now);

        // Open PIN modal after 5 clicks
        if (clickCount + 1 >= 5) {
            setShowPinModal(true);
            setClickCount(0);
        }
    };

    return (
        <>
            <AdminPinModal 
                isOpen={showPinModal} 
                onClose={() => setShowPinModal(false)} 
            />
            
            <footer className="bg-black">
                <div className="mx-auto max-w-[1680px] px-5 py-16 sm:px-8 lg:px-12">
                    <div className="grid gap-10 md:grid-cols-12">
                        <div className="md:col-span-5">
                            {/* Five quick clicks open the trainer login. */}
                            <button
                                type="button"
                                onClick={handleLogoClick}
                                aria-label={SITE_CONFIG.name}
                                data-testid="footer-logo"
                                className="block cursor-default"
                            >
                                <Image
                                    src="/images/logo.svg"
                                    alt=""
                                    width={280}
                                    height={280}
                                    unoptimized
                                    className="w-48 md:w-64"
                                />
                            </button>
                            <address className="mt-8 space-y-1 text-lg not-italic">
                                <p>{SITE_CONFIG.contact.address}</p>
                                <p>
                                    <a
                                        href={`mailto:${SITE_CONFIG.contact.email}`}
                                        className="inline-block py-1 underline underline-offset-4 hover:no-underline"
                                    >
                                        {SITE_CONFIG.contact.email}
                                    </a>
                                </p>
                                <p>
                                    <a
                                        href={`https://instagram.com/${SITE_CONFIG.contact.instagram.replace("@", "")}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block py-1 underline underline-offset-4 hover:no-underline"
                                    >
                                        Instagram {SITE_CONFIG.contact.instagram}
                                    </a>
                                </p>
                            </address>
                        </div>

                        <ul className="grid grid-cols-2 content-end gap-x-8 gap-y-2 md:col-span-7">
                            {[...NAVIGATION, { name: "Over de club", href: "/about" }].map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="display inline-block py-1 text-2xl transition-colors hover:text-steel sm:text-3xl lg:text-5xl"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/25 pt-6 text-sm text-white/75">
                        <p className="mr-auto">
                            © {currentYear} {SITE_CONFIG.name}
                        </p>
                        <Link href="/privacy" className="hover:text-white hover:underline">
                            Privacy
                        </Link>
                        <Link href="/terms" className="hover:text-white hover:underline">
                            Voorwaarden
                        </Link>
                    </div>
                </div>
            </footer>
        </>
    );
}
