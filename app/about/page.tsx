import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutPhilosophy } from "@/components/about/AboutPhilosophy";
import { AboutCTA } from "@/components/about/AboutCTA";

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
        <main>
            <AboutHero />
            <AboutStory />
            <AboutPhilosophy />
            <AboutCTA />
        </main>
    );
}