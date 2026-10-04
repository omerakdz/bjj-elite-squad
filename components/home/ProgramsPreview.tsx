import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DISCIPLINES } from "@/lib/constants";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";

export function ProgramsPreview() {
  return (
    <Section className="bg-black">
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-zinc-800 pb-8 sm:flex-row sm:items-end"><div><p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-500">Wat we trainen</p><h2 className="text-3xl font-semibold text-white sm:text-5xl">Kies je focus.</h2></div><p className="max-w-sm text-zinc-500">Van je eerste les tot competitie. Je hoeft alleen te beginnen.</p></div>
        <div className="divide-y divide-zinc-800 border-y border-zinc-800">
          {DISCIPLINES.map((discipline, index) => <Link href="/programs" key={discipline.id} className="group grid gap-3 py-7 transition-colors hover:bg-zinc-950 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:gap-8"><span className="text-sm text-zinc-600">0{index + 1}</span><div><h3 className="text-2xl font-semibold text-white group-hover:text-red-500">{discipline.title}</h3><p className="mt-1 max-w-xl text-sm text-zinc-500">{discipline.description}</p></div><ArrowUpRight className="h-5 w-5 text-zinc-600 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500" /></Link>)}
        </div>
      </Container>
    </Section>
  );
}
