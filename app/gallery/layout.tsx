import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
    title: "Galerij - Foto's van Trainingen & Evenementen",
    description:
        "Bekijk foto's van onze trainingen, wedstrijden en teamevents. Zie hoe het er bij BJJ Elite Squad aan toe gaat in Lier en Hoboken.",
    path: "/gallery",
    keywords: [
        "BJJ foto's Antwerpen",
        "Jiu-Jitsu training foto's",
        "BJJ academy Lier",
    ],
});

export default function GalleryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
