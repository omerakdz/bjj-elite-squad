import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Algemene Voorwaarden",
    description:
        "Algemene voorwaarden van BJJ Elite Squad. Lees de voorwaarden voor lidmaatschap en training bij onze academy.",
    path: "/terms",
    noIndex: true, // Don't index legal pages
});

export default function TermsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
