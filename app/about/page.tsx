import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Over Ons - Onze Missie en Filosofie",
    description:
        "Leer meer over BJJ Elite Squad. Discipline, respect en groei staan centraal in onze academy. Een hechte gemeenschap voor beginners en ervaren vechters.",
    path: "/about",
    keywords: ["BJJ academy België", "Jiu-Jitsu school Antwerpen", "BJJ community"],
});

export default function AboutPage() {
    return (
        <main>
            {/* Hero */}
            <section className="relative flex h-[60vh] items-center justify-center border-b border-white/10">
                <div className="text-center">
                    <p className="mb-4 uppercase tracking-[0.3em] text-red-500">
                        Over Ons
                    </p>

                    <h1 className="text-5xl font-bold md:text-7xl">
                        Meer dan alleen een sportschool
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
                        Wij helpen mensen groeien in Brazilian Jiu-Jitsu, No-Gi Grappling en
                        Freestyle Wrestling. Niet alleen fysiek, maar ook mentaal.
                    </p>
                </div>
            </section>

            {/* Verhaal */}
            <section className="mx-auto max-w-6xl px-6 py-24">
                <div className="grid gap-12 md:grid-cols-2 items-center">
                    <div>
                        <h2 className="mb-6 text-4xl font-bold">
                            Ons Verhaal
                        </h2>

                        <p className="leading-8 text-zinc-400">
                            Onze academy is opgericht met één duidelijke missie: een plek
                            creëren waar zowel beginners als ervaren sporters zich kunnen
                            ontwikkelen. Iedereen is welkom, ongeacht leeftijd, ervaring of
                            doelstelling.
                            <br />
                            <br />
                            Of je nu traint voor wedstrijden, zelfverdediging, een betere
                            conditie of gewoon omdat je de sport leuk vindt, je maakt deel uit
                            van een hechte en respectvolle gemeenschap waarin we elkaar elke
                            training helpen groeien.
                        </p>
                    </div>

                    <div className="relative flex justify-center">
                        <div className="relative w-full max-w-md">
                            <Image
                                src="/images/bjj-elite-squad-logo.jpg"
                                alt="BJJ Elite Squad - Brazilian Jiu-Jitsu academy logo Lier en Antwerpen"
                                width={500}
                                height={500}
                                className="rounded-2xl shadow-2xl shadow-red-900/20"
                                sizes="(max-width: 768px) 100vw, 500px"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Filosofie */}
            <section className="bg-zinc-950 py-24">
                <div className="mx-auto max-w-6xl px-6">
                    <h2 className="mb-12 text-center text-4xl font-bold">
                        Onze Filosofie
                    </h2>

                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="rounded-2xl border border-white/10 p-8">
                            <h3 className="mb-3 text-xl font-semibold">
                                Discipline
                            </h3>

                            <p className="text-zinc-400">
                                Door consistent te trainen bouw je zowel fysieke als mentale
                                kracht op.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 p-8">
                            <h3 className="mb-3 text-xl font-semibold">
                                Respect
                            </h3>

                            <p className="text-zinc-400">
                                Iedereen begint als beginner. Respect voor elkaar staat altijd
                                centraal.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 p-8">
                            <h3 className="mb-3 text-xl font-semibold">
                                Groei
                            </h3>

                            <p className="text-zinc-400">
                                Elke training is een kans om beter te worden dan gisteren.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-24">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-5xl font-bold">
                        Klaar om te beginnen?
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-zinc-400">
                        Ervaar zelf onze trainingen en ontdek waarom zoveel leden kiezen
                        voor onze academy.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-10 inline-block rounded-lg bg-red-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-red-700"
                    >
                        Plan een gratis proefles
                    </Link>
                </div>
            </section>
        </main>
    );
}