import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";

export function AboutPreview() {
  return (
    <Section className="bg-zinc-950">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500">Onze aanpak</p>
          <div>
            <h2 className="max-w-4xl text-3xl font-semibold leading-tight text-white sm:text-5xl">Een goede training draait om meer dan techniek.</h2>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-zinc-400">BJJ Elite Squad is een plek waar je serieus kunt trainen zonder dat je jezelf hoeft te bewijzen. We bouwen stap voor stap aan techniek, conditie en vertrouwen — met aandacht voor elkaar.</p>
            <div className="mt-10 grid gap-8 border-t border-zinc-800 pt-8 sm:grid-cols-3">
              {[['01', 'Veilig leren', 'Een omgeving waarin ruimte is om fouten te maken.'], ['02', 'Gericht groeien', 'Duidelijke lessen voor elk niveau en doel.'], ['03', 'Samen trainen', 'Een hechte club die elkaar vooruithelpt.']].map(([number, title, text]) => <div key={number}><span className="text-sm text-red-500">{number}</span><h3 className="mt-3 font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{text}</p></div>)}
            </div>
            <Link href="/about" className="mt-9 inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-red-500">Meer over de club <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
