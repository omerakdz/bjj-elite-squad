import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Onze Disciplines - Gi, No-Gi & Wrestling",
    description:
        "Train Brazilian Jiu-Jitsu (Gi & No-Gi) en Freestyle Wrestling bij BJJ Elite Squad. Professionele training voor alle niveaus. Kies je discipline of combineer ze.",
    path: "/programs",
    keywords: [
        "BJJ Gi training",
        "No-Gi Jiu-Jitsu",
        "Freestyle Wrestling België",
        "Grappling training Antwerpen",
        "MMA training",
    ],
});

export default function ProgramsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
