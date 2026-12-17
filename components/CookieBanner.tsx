"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { initGA, disableGA } from "@/lib/analytics";

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Check if user has already made a choice
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setShowBanner(true);
    } else if (consent === "accepted") {
      // Initialize GA if consent was previously given
      initGA();
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    localStorage.setItem("cookieConsentDate", new Date().toISOString());
    setShowBanner(false);
    // Initialize Google Analytics
    initGA();
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    localStorage.setItem("cookieConsentDate", new Date().toISOString());
    setShowBanner(false);
    // Disable Google Analytics
    disableGA();
  };

  if (!isClient || !showBanner) return null;

  return (
    <section
      aria-label="Cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t-[3px] border-white bg-black"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-3xl text-sm">
          We bewaren je voorkeuren in je browser en willen graag met Google Analytics
          geanonimiseerde bezoekcijfers bijhouden. Dat laatste doen we alleen als je het goed
          vindt.{" "}
          <Link href="/privacy" className="font-semibold underline underline-offset-4">
            Privacybeleid
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button onClick={handleDecline} className="btn btn-line min-h-12 flex-1">
            Weigeren
          </button>
          <button onClick={handleAccept} className="btn btn-line min-h-12 flex-1">
            Accepteren
          </button>
        </div>
      </div>
    </section>
  );
}
