import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";

export function CallToAction() {
  return <Section className="bg-black"><Container><div className="flex flex-col gap-8 border-l-2 border-red-600 bg-zinc-950 px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between md:py-14"><div><p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-500">Klaar om te starten?</p><h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">Kom trainen. De eerste les is op ons.</h2><p className="mt-3 text-zinc-400">Geen ervaring nodig — alleen zin om te bewegen.</p></div><Link href="/contact" className="group inline-flex shrink-0 items-center justify-center gap-2 bg-red-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-red-700">Plan je proefles <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></div></Container></Section>;
}
