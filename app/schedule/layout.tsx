import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Trainingsschema - Mortsel",
    description:
        "Bekijk ons trainingsschema in Mortsel: Gi, No-Gi, Wrestling, Boxing en MMA voor alle niveaus.",
    path: "/schedule",
    keywords: [
        "BJJ trainingsschema Mortsel",
        "Jiu-Jitsu trainingstijden Antwerpen",
        "Vechtsport Mortsel",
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
