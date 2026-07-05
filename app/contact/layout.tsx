import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Contact - Neem Contact Op",
    description:
        "Neem contact op met BJJ Elite Squad. Vragen over training, lidmaatschap of een proefles boeken? We staan klaar in Lier en Hoboken (Antwerpen). WhatsApp, email of kom langs.",
    path: "/contact",
    keywords: [
        "Contact BJJ Antwerpen",
        "BJJ proefles Lier",
        "Jiu-Jitsu informatie",
    ],
});

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
