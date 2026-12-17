"use client";

import { useState, useEffect } from "react";
import { X, Lock, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAdmin } from "@/contexts/AdminContext";

interface AdminPinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminPinModal({ isOpen, onClose }: AdminPinModalProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const { verifyPin } = useAdmin();

  useEffect(() => {
    if (isOpen) {
      setPin("");
      setError("");
      setIsVerifying(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (pin.length !== 4) {
      setError("PIN moet 4 cijfers zijn");
      return;
    }

    setIsVerifying(true);
    setError("");

    try {
      const isValid = await verifyPin(pin);
      if (isValid) {
        onClose();
      } else {
        setError("Onjuiste PIN code");
        setPin("");
      }
    } catch (err) {
      setError("Verificatie mislukt. Probeer opnieuw.");
      setPin("");
    } finally {
      setIsVerifying(false);
    }
  };

  const handlePinChange = (value: string) => {
    // Only allow numbers and max 4 digits
    const numericValue = value.replace(/\D/g, "").slice(0, 4);
    setPin(numericValue);
    setError("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-mat border border-line rounded-[2px] w-full max-w-md"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-line">
                <div className="flex items-center gap-3">
                  <h2 className="display text-3xl">Trainer Mode</h2>
                </div>
                <button
                  onClick={onClose}
                  className="text-steel hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-steel mb-6">
                  Voer je 4-cijferige PIN code in om toegang te krijgen tot trainer functies.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* PIN Input */}
                  <div>
                    <label className="block text-sm font-medium text-steel mb-2">
                      PIN Code
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={pin}
                      onChange={(e) => handlePinChange(e.target.value)}
                      className="w-full px-4 py-3 bg-black border border-[#777] rounded-[2px] text-white text-center text-2xl tracking-widest focus:border-white"
                      placeholder="••••"
                      autoFocus
                      maxLength={4}
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-[#ff5a5f] text-sm bg-mat border border-belt rounded-[2px] p-3">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      disabled={isVerifying}
                      className="flex-1 bg-line hover:bg-[#444] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-[2px] transition-colors"
                    >
                      Annuleer
                    </button>
                    <button
                      type="submit"
                      disabled={pin.length !== 4 || isVerifying}
                      className="flex-1 bg-belt hover:bg-belt-dark disabled:bg-[#555] disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-[2px] transition-colors flex items-center justify-center gap-2"
                    >
                      <Lock className="h-5 w-5" />
                      {isVerifying ? "Verifiëren..." : "Ontgrendel"}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
