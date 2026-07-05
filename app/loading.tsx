import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";

export default function Loading() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black flex items-center justify-center">
            <Section>
                <Container>
                    <div className="text-center">
                        {/* Spinner */}
                        <div className="mb-8 flex justify-center">
                            <div className="relative w-20 h-20">
                                <div className="absolute inset-0 border-4 border-zinc-800 rounded-full"></div>
                                <div className="absolute inset-0 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                            </div>
                        </div>

                        {/* Loading Text */}
                        <h2 className="text-2xl font-bold text-white mb-2">Laden...</h2>
                        <p className="text-gray-400">Even geduld terwijl we de content laden</p>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
