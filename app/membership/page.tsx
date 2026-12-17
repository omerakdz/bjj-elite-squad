import Link from "next/link";
import { FAQ, MEMBERSHIP_PLANS } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { PageHeader } from "@/components/Shared/PageHeader";

export default function MembershipPage() {
    return (
        <>
            <PageHeader title="Lidmaatschap" image="mat" imagePosition="60% 45%">
                <p>Eén prijs voor alle trainingen. Je kunt elke maand opzeggen.</p>
            </PageHeader>

            <Container className="grid gap-3 py-16 md:py-24 lg:grid-cols-[3fr_2fr]">
                {MEMBERSHIP_PLANS.map((plan) => (
                    <section
                        key={plan.id}
                        className={`flex flex-col overflow-clip p-6 sm:p-10 ${
                            plan.popular ? "bg-white text-black" : "bg-mat"
                        }`}
                    >
                        <h2 className="text-xl font-bold">{plan.name}</h2>
                        <p className="mt-6">
                            <span
                                className={`display block ${
                                    plan.popular
                                        ? "text-[clamp(9rem,27vw,26rem)]"
                                        : "text-[clamp(5.5rem,13vw,13rem)]"
                                }`}
                            >
                                {plan.price}
                            </span>
                            <span className="mt-3 block text-lg font-semibold">{plan.period}</span>
                        </p>
                        <p className="mt-6 text-lg">{plan.description}</p>
                        <ul className="mt-6 mb-10 border-t border-current/30">
                            {plan.features.map((feature) => (
                                <li key={feature} className="border-b border-current/30 py-3">
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/contact"
                            className={`btn mt-auto self-start ${
                                plan.popular
                                    ? "btn-red text-white [--tip-text:white] [--tip:black]"
                                    : "btn-line"
                            }`}
                        >
                            {plan.cta}
                        </Link>
                    </section>
                ))}
            </Container>

            <section className="bg-mat">
                <Container className="grid gap-10 py-20 md:py-28 lg:grid-cols-12">
                    <h2 className="display text-7xl md:text-8xl lg:col-span-4">
                        Vragen
                        <br />
                        vooraf
                    </h2>
                    <dl className="lg:col-span-8">
                        {FAQ.map((item) => (
                            <div
                                key={item.question}
                                className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-2"
                            >
                                <dt className="text-xl font-bold">{item.question}</dt>
                                <dd className="text-white/85">{item.answer}</dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>
        </>
    );
}
