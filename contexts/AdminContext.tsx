"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface AdminContextType {
  isAdminMode: boolean;
  setIsAdminMode: (value: boolean) => void;
  verifyPin: (pin: string) => Promise<boolean>;
  getAuthHeaders: () => Record<string, string>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminPin, setAdminPin] = useState<string | null>(null);

  const verifyPin = async (pin: string): Promise<boolean> => {
    try {
      const response = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });

      if (response.ok) {
        setIsAdminMode(true);
        setAdminPin(pin);
        // Store in sessionStorage so it persists during session
        sessionStorage.setItem("adminMode", "true");
        sessionStorage.setItem("adminPin", pin);
        return true;
      }
      return false;
    } catch (error) {
      console.error("PIN verification error:", error);
      return false;
    }
  };

  const getAuthHeaders = (): Record<string, string> => {
    // Always check sessionStorage first for the most up-to-date pin
    if (typeof window !== "undefined") {
      const storedPin = sessionStorage.getItem("adminPin");
      if (storedPin) {
        return { "x-admin-auth": storedPin };
      }
    }

    // Fallback to state
    if (adminPin) {
      return { "x-admin-auth": adminPin };
    }

    return {};
  };

  // Check sessionStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("adminMode");
      const storedPin = sessionStorage.getItem("adminPin");
      if (stored === "true" && storedPin) {
        setIsAdminMode(true);
        setAdminPin(storedPin);
      }
    }
  }, []);

  // Clear sessionStorage when admin mode is turned off
  useEffect(() => {
    if (typeof window !== "undefined" && !isAdminMode) {
      sessionStorage.removeItem("adminMode");
      sessionStorage.removeItem("adminPin");
      setAdminPin(null);
    }
  }, [isAdminMode]);

  return (
    <AdminContext.Provider value={{ isAdminMode, setIsAdminMode, verifyPin, getAuthHeaders }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
