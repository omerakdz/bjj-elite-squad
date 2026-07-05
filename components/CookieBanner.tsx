"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, X } from "lucide-react";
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

  if (!isClient) return null;

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="max-w-6xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 p-6">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-red-600/20 rounded-full flex items-center justify-center">
                  <Cookie className="h-6 w-6 text-red-500" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-2">
                <h3 className="text-lg font-bold text-white">
                  Cookie Instellingen
                </h3>
                <p className="text-sm text-gray-400">
                  Wij gebruiken cookies en Google Analytics om je ervaring te verbeteren en onze website te analyseren.
                  Door te accepteren, ga je akkoord met:
                </p>
                <ul className="text-sm text-gray-400 list-disc list-inside space-y-1 ml-2">
                  <li>Lokale opslag voor voorkeuren (admin modus, cookie keuze)</li>
                  <li>Google Analytics voor bezoekersstatistieken (geanonimiseerd)</li>
                </ul>
                <p className="text-sm text-gray-400">
                  <Link
                    href="/privacy"
                    className="text-red-500 hover:text-red-400 underline"
                  >
                    Lees meer in ons privacybeleid
                  </Link>
                  .
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <button
                  onClick={handleDecline}
                  className="px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-medium transition-colors text-sm"
                >
                  Weigeren
                </button>
                <button
                  onClick={handleAccept}
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors text-sm"
                >
                  Accepteren
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
