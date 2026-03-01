"use client";

import { useState, useEffect } from "react";
import { X, Bug, Trash2, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LogEntry {
    id: number;
    timestamp: string;
    type: "info" | "error" | "success" | "warning";
    message: string;
    details?: any;
}

// Global log storage
let globalLogs: LogEntry[] = [];
let logId = 0;
const listeners: Set<(logs: LogEntry[]) => void> = new Set();

export const debugLog = {
    info: (message: string, details?: any) => addLog("info", message, details),
    error: (message: string, details?: any) => addLog("error", message, details),
    success: (message: string, details?: any) => addLog("success", message, details),
    warning: (message: string, details?: any) => addLog("warning", message, details),
};

function addLog(type: LogEntry["type"], message: string, details?: any) {
    const entry: LogEntry = {
        id: logId++,
        timestamp: new Date().toLocaleTimeString("nl-NL"),
        type,
        message,
        details,
    };

    globalLogs = [entry, ...globalLogs].slice(0, 100); // Keep last 100 logs
    listeners.forEach((listener) => listener([...globalLogs]));

    // Also log to real console
    const consoleMethod = type === "error" ? console.error : type === "warning" ? console.warn : console.log;
    consoleMethod(`[${type.toUpperCase()}] ${message}`, details || "");
}

interface DebugLoggerProps {
    isAdminMode: boolean;
}

export function DebugLogger({ isAdminMode }: DebugLoggerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [logs, setLogs] = useState<LogEntry[]>(globalLogs);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const updateLogs = (newLogs: LogEntry[]) => setLogs(newLogs);
        listeners.add(updateLogs);
        return () => {
            listeners.delete(updateLogs);
        };
    }, []);

    if (!isAdminMode) return null;

    const hasErrors = logs.some((log) => log.type === "error");

    const clearLogs = () => {
        globalLogs = [];
        setLogs([]);
    };

    const copyLogs = () => {
        const text = logs
            .map((log) => `[${log.timestamp}] ${log.type.toUpperCase()}: ${log.message}${log.details ? "\n" + JSON.stringify(log.details, null, 2) : ""}`)
            .join("\n\n");
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const getTypeColor = (type: LogEntry["type"]) => {
        switch (type) {
            case "error":
                return "bg-red-600/20 border-red-600/30 text-red-400";
            case "warning":
                return "bg-yellow-600/20 border-yellow-600/30 text-yellow-400";
            case "success":
                return "bg-green-600/20 border-green-600/30 text-green-400";
            default:
                return "bg-blue-600/20 border-blue-600/30 text-blue-400";
        }
    };

    const getTypeIcon = (type: LogEntry["type"]) => {
        switch (type) {
            case "error":
                return "❌";
            case "warning":
                return "⚠️";
            case "success":
                return "✅";
            default:
                return "ℹ️";
        }
    };

    return (
        <>
            {/* Floating Debug Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all ${hasErrors
                        ? "bg-red-600 hover:bg-red-700 animate-pulse"
                        : "bg-zinc-800 hover:bg-zinc-700"
                    }`}
            >
                <Bug className="h-6 w-6 text-white" />
                {logs.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                        {logs.length > 99 ? "99+" : logs.length}
                    </span>
                )}
            </motion.button>

            {/* Debug Panel */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                        />

                        <div className="fixed inset-4 z-50 flex items-center justify-center md:inset-8">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-full flex flex-col"
                            >
                                {/* Header */}
                                <div className="flex items-center justify-between p-4 border-b border-zinc-800">
                                    <div className="flex items-center gap-3">
                                        <Bug className="h-6 w-6 text-red-500" />
                                        <div>
                                            <h2 className="text-xl font-bold text-white">Debug Logs</h2>
                                            <p className="text-xs text-gray-400">
                                                {logs.length} {logs.length === 1 ? "entry" : "entries"}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={copyLogs}
                                            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                                            title="Kopieer logs"
                                        >
                                            {copied ? (
                                                <Check className="h-5 w-5 text-green-500" />
                                            ) : (
                                                <Copy className="h-5 w-5 text-gray-400" />
                                            )}
                                        </button>
                                        <button
                                            onClick={clearLogs}
                                            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                                            title="Wis logs"
                                        >
                                            <Trash2 className="h-5 w-5 text-gray-400" />
                                        </button>
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                                        >
                                            <X className="h-6 w-6 text-gray-400" />
                                        </button>
                                    </div>
                                </div>

                                {/* Logs */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                                    {logs.length === 0 ? (
                                        <div className="text-center py-12 text-gray-500">
                                            <Bug className="h-16 w-16 mx-auto mb-4 opacity-30" />
                                            <p>Nog geen logs</p>
                                        </div>
                                    ) : (
                                        logs.map((log) => (
                                            <div
                                                key={log.id}
                                                className={`p-3 rounded-lg border ${getTypeColor(log.type)}`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <span className="text-xl flex-shrink-0">
                                                        {getTypeIcon(log.type)}
                                                    </span>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-baseline gap-2 mb-1">
                                                            <span className="text-xs font-mono text-gray-500">
                                                                {log.timestamp}
                                                            </span>
                                                            <span className="text-xs font-semibold uppercase">
                                                                {log.type}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-white break-words">
                                                            {log.message}
                                                        </p>
                                                        {log.details && (
                                                            <pre className="mt-2 text-xs bg-black/30 p-2 rounded overflow-x-auto">
                                                                {typeof log.details === "string"
                                                                    ? log.details
                                                                    : JSON.stringify(log.details, null, 2)}
                                                            </pre>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
