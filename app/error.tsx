"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log error to error reporting service
        console.error("Application error:", error);
    }, [error]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black flex items-center justify-center">
            <Section>
                <Container>
                    <div className="text-center max-w-2xl mx-auto">
                        {/* Error Icon */}
                        <div className="mb-8 flex justify-center">
                            <div className="w-24 h-24 bg-red-600/20 rounded-full flex items-center justify-center">
                                <AlertTriangle className="h-12 w-12 text-red-500" />
                            </div>
                        </div>

                        {/* Message */}
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Er ging iets mis
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            We hebben een onverwachte fout gedetecteerd. Probeer de pagina opnieuw te laden.
                        </p>

                        {/* Error Details (only in development) */}
                        {process.env.NODE_ENV === "development" && (
                            <div className="mb-8 p-4 bg-zinc-900 border border-zinc-800 rounded-lg text-left">
                                <p className="text-sm text-red-400 font-mono break-all">
                                    {error.message}
                                </p>
                                {error.digest && (
                                    <p className="text-xs text-gray-500 mt-2">
                                        Error ID: {error.digest}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={reset}
                                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
                            >
                                <RefreshCw className="h-5 w-5" />
                                Probeer Opnieuw
                            </button>
                            <Link
                                href="/"
                                className="inline-flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
                            >
                                <Home className="h-5 w-5" />
                                Terug naar Home
                            </Link>
                        </div>

                        {/* Help Text */}
                        <p className="mt-12 text-sm text-gray-500">
                            Blijft het probleem zich voordoen?{" "}
                            <Link href="/contact" className="text-red-500 hover:text-red-400">
                                Neem contact met ons op
                            </Link>
                        </p>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
