import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Onze Vechters - Champions & Competitors",
    description:
        "Ontmoet onze BJJ fighters. Van kids tot volwassenen, onze leden trainen hard en vertegenwoordigen BJJ Elite Squad op nationale en internationale wedstrijden.",
    path: "/fighters",
    keywords: [
        "BJJ competitors België",
        "Jiu-Jitsu fighters Antwerpen",
        "BJJ kids team",
    ],
});

export default function FightersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
