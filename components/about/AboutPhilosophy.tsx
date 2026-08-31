const philosophyValues = [
    {
        title: "Discipline",
        description:
            "Door consistent te trainen bouw je zowel fysieke als mentale kracht op.",
    },
    {
        title: "Respect",
        description:
            "Iedereen begint als beginner. Respect voor elkaar staat altijd centraal.",
    },
    {
        title: "Groei",
        description: "Elke training is een kans om beter te worden dan gisteren.",
    },
];

export function AboutPhilosophy() {
    return (
        <section className="bg-zinc-950 py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="mb-12 text-center text-4xl font-bold">
                    Onze Filosofie
                </h2>

                <div className="grid gap-8 md:grid-cols-3">
                    {philosophyValues.map((value) => (
                        <div
                            key={value.title}
                            className="rounded-2xl border border-white/10 p-8"
                        >
                            <h3 className="mb-3 text-xl font-semibold">{value.title}</h3>
                            <p className="text-zinc-400">{value.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
