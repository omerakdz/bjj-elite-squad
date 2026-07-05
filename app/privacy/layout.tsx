import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Privacybeleid",
    description:
        "Privacybeleid van BJJ Elite Squad. Lees hoe wij omgaan met uw persoonlijke gegevens en cookies.",
    path: "/privacy",
    noIndex: true, // Don't index legal pages
});

export default function PrivacyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
