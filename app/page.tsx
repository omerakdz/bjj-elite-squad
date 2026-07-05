import { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";
import { SchedulePreview } from "@/components/home/SchedulePreview";
import { Testimonials } from "@/components/home/Testimonials";
import { CallToAction } from "@/components/home/CallToAction";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "BJJ Elite Squad - Brazilian Jiu-Jitsu in Lier & Antwerpen",
  description:
    "Professionele Brazilian Jiu-Jitsu training in Lier en Hoboken. Gi, No-Gi en Freestyle Wrestling voor alle niveaus. Proefles altijd welkom. Train met champions.",
  path: "/",
  keywords: [
    "BJJ Lier",
    "Jiu-Jitsu Antwerpen",
    "Brazilian Jiu-Jitsu België",
    "No-Gi Grappling",
    "MMA training Antwerpen",
    "Vechtsport Lier",
  ],
});

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ProgramsPreview />
      <SchedulePreview />
      <Testimonials />
      <CallToAction />
    </>
  );
}
