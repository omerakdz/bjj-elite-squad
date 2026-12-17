import { Container } from "@/components/Shared/Container";

const values = [
    {
        title: "Discipline",
        description: "Wie blijft komen, wordt beter. Dat geldt voor je lichaam en voor je hoofd.",
    },
    {
        title: "Respect",
        description: "Iedereen is ooit als beginner de mat op gestapt. Zo gaan we met elkaar om.",
    },
    {
        title: "Groei",
        description: "Elke training is een kans om beter te worden dan gisteren.",
    },
];

export function AboutPhilosophy() {
    return (
        <section className="overflow-clip bg-mat">
            <Container className="py-16 md:py-24">
                <h2 className="sr-only">Hoe we trainen</h2>
                {values.map((value) => (
                    <div
                        key={value.title}
                        className="grid gap-x-10 gap-y-4 border-b border-line py-8 last:border-0 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end"
                    >
                        <h3 className="display squeeze text-[clamp(4rem,15vw,15rem)] whitespace-nowrap">
                            {value.title}
                        </h3>
                        <p className="relative bg-mat text-lg lg:pb-4 lg:pl-8">{value.description}</p>
                    </div>
                ))}
            </Container>
        </section>
    );
}
