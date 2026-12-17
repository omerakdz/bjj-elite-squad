"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/Shared/Container";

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
        <Container className="pt-36 pb-20 md:pt-44">
            <h1 className="display text-7xl md:text-9xl">Er ging iets mis</h1>
            <p className="mt-6 max-w-xl text-lg">
                De pagina kon niet worden geladen. Probeer het opnieuw, of{" "}
                <Link href="/contact" className="link">
                    laat het ons weten
                </Link>{" "}
                als het blijft gebeuren.
            </p>

            {process.env.NODE_ENV === "development" && (
                <p className="mt-8 bg-mat p-5 text-sm break-all">
                    {error.message}
                    {error.digest && ` (${error.digest})`}
                </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                <button onClick={reset} className="btn btn-red">
                    Opnieuw proberen
                </button>
                <Link href="/" className="link py-2">
                    Naar de homepage
                </Link>
            </div>
        </Container>
    );
}
