import { Instagram, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "../Shared/Container";
import { Section } from "../Shared/Section";

export function Testimonials() {
  const instagramHandle = SITE_CONFIG.contact.instagram;
  return <Section className="bg-zinc-950"><Container><div className="grid gap-8 border-y border-zinc-800 py-10 md:grid-cols-[1fr_auto] md:items-center"><div><p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-500">Uit de dojo</p><h2 className="text-3xl font-semibold text-white sm:text-4xl">Zie hoe we trainen.</h2><p className="mt-3 max-w-xl leading-7 text-zinc-400">Training, wedstrijden en momenten met het team. Volg onze week op Instagram.</p></div><a href={`https://instagram.com/${instagramHandle.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border border-zinc-700 px-5 py-3 font-semibold text-white transition-colors hover:border-red-500 hover:text-red-500"><Instagram className="h-5 w-5" /> {instagramHandle} <ArrowUpRight className="h-4 w-4" /></a></div></Container></Section>;
}
