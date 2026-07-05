import Link from "next/link";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Home, Search, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black flex items-center justify-center">
            <Section>
                <Container>
                    <div className="text-center max-w-2xl mx-auto">
                        {/* 404 Visual */}
                        <div className="mb-8">
                            <h1 className="text-9xl font-bold text-red-600 mb-4">404</h1>
                            <div className="h-1 w-32 bg-red-600 mx-auto mb-8"></div>
                        </div>

                        {/* Message */}
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Pagina Niet Gevonden
                        </h2>
                        <p className="text-xl text-gray-400 mb-12">
                            Deze pagina bestaat niet of is verplaatst. Geen probleem, we helpen je terug op de mat.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/"
                                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
                            >
                                <Home className="h-5 w-5" />
                                Terug naar Home
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
                            >
                                <Search className="h-5 w-5" />
                                Contact
                            </Link>
                        </div>

                        {/* Quick Links */}
                        <div className="mt-16 pt-8 border-t border-zinc-800">
                            <p className="text-sm text-gray-500 mb-4">Misschien zoek je:</p>
                            <div className="flex flex-wrap gap-3 justify-center">
                                <Link
                                    href="/programs"
                                    className="text-sm text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    Disciplines
                                </Link>
                                <span className="text-gray-600">•</span>
                                <Link
                                    href="/schedule"
                                    className="text-sm text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    Trainingsschema
                                </Link>
                                <span className="text-gray-600">•</span>
                                <Link
                                    href="/membership"
                                    className="text-sm text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    Lidmaatschap
                                </Link>
                                <span className="text-gray-600">•</span>
                                <Link
                                    href="/coaches"
                                    className="text-sm text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    Coaches
                                </Link>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
