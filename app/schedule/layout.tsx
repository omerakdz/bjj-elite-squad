import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Trainingsschema - Lier & Hoboken",
    description:
        "Bekijk ons complete trainingsschema. Train op 2 locaties: Lier en Hoboken. Gi, No-Gi, Kids classes en Open Mat sessies voor alle niveaus. Flexibel schema.",
    path: "/schedule",
    keywords: [
        "BJJ trainingsschema Lier",
        "Jiu-Jitsu trainingstijden Antwerpen",
        "BJJ Hoboken",
        "Open Mat Lier",
        "Kids BJJ training",
    ],
});

export default function ScheduleLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
