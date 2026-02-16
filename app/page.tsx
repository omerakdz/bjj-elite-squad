import { Hero } from "@/components/home/Hero";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";
import { SchedulePreview } from "@/components/home/SchedulePreview";
import { Testimonials } from "@/components/home/Testimonials";
import { CallToAction } from "@/components/home/CallToAction";
import { RamadanBanner } from "@/components/Shared/RamadanBanner";

export default function Home() {
  return (
    <>
      <RamadanBanner />
      <Hero />
      <ProgramsPreview />
      <SchedulePreview />
      <Testimonials />
      <CallToAction />
    </>
  );
}
