"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initGA, trackPageView, hasAnalyticsConsent } from "@/lib/analytics";

export function GoogleAnalytics() {
    const pathname = usePathname();

    useEffect(() => {
        // Initialize GA if consent is given
        if (hasAnalyticsConsent()) {
            initGA();
        }
    }, []);

    useEffect(() => {
        // Track page views on route change
        if (hasAnalyticsConsent() && pathname) {
            trackPageView(pathname);
        }
    }, [pathname]);

    return null;
}
