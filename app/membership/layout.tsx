import { Metadata } from "next";
import { generateMetadata as genMeta, generateFAQSchema } from "@/lib/seo";
import { FAQ } from "@/lib/constants";

export const metadata: Metadata = genMeta({
    title: "Lidmaatschap - Flexibele Prijzen",
    description:
        "Eerlijke en transparante prijzen voor BJJ training. Onbeperkt trainen in alle disciplines. Geen verborgen kosten. Proefles altijd gratis. Start vandaag nog.",
    path: "/membership",
    keywords: [
        "BJJ lidmaatschap Antwerpen",
        "Jiu-Jitsu prijzen",
        "BJJ membership België",
        "Gratis proefles BJJ",
    ],
});

export default function MembershipLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Generate FAQ structured data
    const faqSchema = generateFAQSchema(FAQ);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />
            {children}
        </>
    );
}
