import { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Roster } from "@/components/home/Roster";
import { DisciplinePanels } from "@/components/home/DisciplinePanels";
import { SchedulePreview } from "@/components/home/SchedulePreview";
import { CoachPreview } from "@/components/home/CoachPreview";
import { BeltStrip } from "@/components/Shared/BeltStrip";
import { TrialBand } from "@/components/Shared/TrialBand";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "BJJ Elite Squad - Brazilian Jiu-Jitsu in Mortsel & Antwerpen",
  description:
    "Professionele Brazilian Jiu-Jitsu training in Mortsel. Gi, No-Gi en Freestyle Wrestling voor alle niveaus. Proefles altijd welkom. Train met champions.",
  path: "/",
  keywords: [
    "BJJ Mortsel",
    "Jiu-Jitsu Antwerpen",
    "Brazilian Jiu-Jitsu België",
    "No-Gi Grappling",
    "MMA training Antwerpen",
    "Vechtsport Mortsel",
  ],
});

export default function Home() {
  return (
    <>
      <Hero />
      <BeltStrip />
      <DisciplinePanels />
      <SchedulePreview />
      <CoachPreview />
      <Roster />
      <TrialBand />
    </>
  );
}
