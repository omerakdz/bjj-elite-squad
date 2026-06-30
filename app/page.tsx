import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";
import { SchedulePreview } from "@/components/home/SchedulePreview";
import { Testimonials } from "@/components/home/Testimonials";
import { CallToAction } from "@/components/home/CallToAction";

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
