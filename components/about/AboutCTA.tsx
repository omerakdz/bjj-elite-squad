import Link from "next/link";

export function AboutCTA() {
    return (
        <section className="py-24">
            <div className="mx-auto max-w-4xl text-center">
                <h2 className="text-5xl font-bold">Klaar om te beginnen?</h2>
                <p className="mx-auto mt-6 max-w-xl text-zinc-400">
                    Ervaar zelf onze trainingen en ontdek waarom zoveel leden kiezen voor
                    onze academy.
                </p>
                <Link
                    href="/contact"
                    className="mt-10 inline-block rounded-lg bg-red-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-red-700"
                >
                    Plan een gratis proefles
                </Link>
            </div>
        </section>
    );
}
