"use client";

import { motion } from "motion/react";
import { X } from "lucide-react";

interface ConfirmDeleteModalProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDeleteModal({
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDeleteModalProps) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onCancel}
        className="fixed inset-0 bg-black/80 z-50"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-mat border border-line rounded-[2px] w-full max-w-md overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-line">
            <div className="flex items-center gap-3">
              <h2 className="display text-3xl">{title}</h2>
            </div>
            <button
              onClick={onCancel}
              className="text-steel hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-steel text-base leading-relaxed">
              {message}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 p-6 bg-mat border-t border-line">
            <button
              onClick={onCancel}
              className="flex-1 px-6 py-3 bg-line hover:bg-[#444] text-white rounded-[2px] font-semibold transition-colors"
            >
              Nee, Annuleren
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-6 py-3 bg-belt hover:bg-belt-dark text-white rounded-[2px] font-semibold transition-colors"
            >
              Ja, Verwijder
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
}
