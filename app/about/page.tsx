import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";
import { PageHeader } from "@/components/Shared/PageHeader";
import { TrialBand } from "@/components/Shared/TrialBand";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutPhilosophy } from "@/components/about/AboutPhilosophy";

export const metadata: Metadata = genMeta({
    title: "Over Ons - Onze Missie en Filosofie",
    description:
        "Leer meer over BJJ Elite Squad. Discipline, respect en groei staan centraal in onze academy. Een hechte gemeenschap voor beginners en ervaren vechters.",
    path: "/about",
    keywords: [
        "BJJ academy België",
        "Jiu-Jitsu school Antwerpen",
        "BJJ community",
    ],
});

export default function AboutPage() {
    return (
        <>
            <PageHeader title="De club" image="band" imagePosition="50% 35%">
                <p>
                    BJJ Elite Squad is een club voor Brazilian Jiu-Jitsu, No-Gi en Freestyle
                    Wrestling in Mortsel.
                </p>
            </PageHeader>
            <AboutStory />
            <AboutPhilosophy />
            <TrialBand />
        </>
    );
}
