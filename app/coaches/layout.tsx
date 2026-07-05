import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Onze Coaches - World-Class Instructors",
    description:
        "Train met de beste BJJ coaches in Antwerpen. Onze instructors hebben internationale ervaring en helpen fighters op elk niveau groeien. Ontmoet ons team.",
    path: "/coaches",
    keywords: [
        "BJJ coaches Antwerpen",
        "Jiu-Jitsu instructors",
        "BJJ Brown Belt",
        "Wrestling coach België",
    ],
});

export default function CoachesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
