"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { COACHES } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { Award, Users, Trophy, Target } from "lucide-react";
import { getBeltColor } from "@/lib/utils";

export default function CoachesPage() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <Section className="bg-gradient-to-br from-black via-zinc-950 to-black">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
                            <Users className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                World-class instructors
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Onze Coaches
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Train met de beste. Onze coaches hebben internationale ervaring
                            en zijn gepassioneerd over het ontwikkelen van fighters op elk niveau.
                        </p>
                    </motion.div>
                </Container>
            </Section>

            {/* Head Coach */}
            <Section className="bg-zinc-950">
                <Container>
                    <Heading
                        title="Hoofdcoach"
                        subtitle="Onze Head Instructor"
                        centered
                        className="mb-12"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        {COACHES.slice(0, 1).map((coach) => (
                            <div
                                key={coach.id}
                                className="group bg-zinc-900 border-2 border-red-600/30 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 shadow-2xl shadow-red-600/10"
                            >
                                <div className="lg:flex">
                                    {/* Image Placeholder */}
                                    <div className="relative lg:w-1/2 h-96 lg:h-[28rem] bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                                        <div className="absolute inset-0 flex items-center justify-center pt-20 lg:pt-32 pb-8 lg:pb-12 bjj">
                                            <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-red-600 shadow-2xl shadow-red-600/50">
                                                <Image
                                                    src={coach.image}
                                                    alt={`${coach.name} - ${coach.belt} BJJ coach bij BJJ Elite Squad`}
                                                    fill
                                                    className="object-cover"
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    priority
                                                />
                                            </div>
                                        </div>

                                        {/* Belt Badge */}
                                        <div className={`absolute top-6 right-6 ${getBeltColor(coach.belt)} backdrop-blur-sm px-6 py-3 rounded-lg border border-white/10`}>
                                            <p className="text-base font-bold text-white">{coach.belt}</p>
                                        </div>

                                        {/* Head Coach Badge */}
                                        <div className="absolute top-6 left-6 bg-red-600 px-6 py-3 rounded-lg">
                                            <p className="text-sm font-bold text-white">HEAD COACH</p>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="lg:w-1/2 p-8">
                                        {/* Name & Title */}
                                        <h3 className="text-3xl font-bold text-white mb-2">
                                            {coach.name}
                                        </h3>
                                        <p className="text-red-500 font-bold text-lg mb-1">
                                            {coach.specialization}
                                        </p>
                                        <p className="text-gray-400 mb-6">{coach.years}</p>

                                        {/* Bio */}
                                        <p className="text-gray-300 leading-relaxed mb-6">
                                            {coach.bio}
                                        </p>

                                        {/* Achievements */}
                                        <div className="space-y-2">
                                            <p className="font-semibold text-white mb-3 flex items-center">
                                                <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                                                Prestaties
                                            </p>
                                            <ul className="space-y-2">
                                                {coach.achievements.map((achievement, i) => (
                                                    <li key={i} className="flex items-start text-gray-300">
                                                        <div className="w-2 h-2 bg-red-600 rounded-full mr-3 mt-2 flex-shrink-0" />
                                                        {achievement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </Container>
            </Section>

            {/* Assistant Coaches */}
            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Assistent Coaches"
                        subtitle="Onze toegewijde hulpcoaches"
                        centered
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {COACHES.slice(1).map((coach, index) => (
                            <motion.div
                                key={coach.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/10"
                            >
                                {/* Image Placeholder */}
                                <div className="relative h-72 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                                    <div className="absolute inset-0 flex items-center justify-center pt-16">
                                        <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-zinc-700 shadow-xl">
                                            <Image
                                                src={coach.image}
                                                alt={`${coach.name} - ${coach.belt} BJJ assistent coach bij BJJ Elite Squad`}
                                                fill
                                                className="object-cover object-top"
                                                sizes="(max-width: 768px) 160px, 160px"
                                            />
                                        </div>
                                    </div>

                                    {/* Belt Badge */}
                                    <div className={`absolute top-4 right-4 ${getBeltColor(coach.belt)} backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10`}>
                                        <p className="text-sm font-semibold text-white">{coach.belt}</p>
                                    </div>

                                    {/* Assistant Badge */}
                                    <div className="absolute top-4 left-4 bg-zinc-700 px-4 py-2 rounded-lg">
                                        <p className="text-xs font-semibold text-white">ASSISTENT</p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    {/* Name & Title */}
                                    <h3 className="text-xl font-bold text-white mb-1">
                                        {coach.name}
                                    </h3>
                                    <p className="text-red-500 font-semibold mb-2">
                                        {coach.specialization}
                                    </p>
                                    <p className="text-gray-400 text-sm mb-4">{coach.years}</p>

                                    {/* Bio */}
                                    <p className="text-gray-300 text-sm leading-relaxed mb-6">
                                        {coach.bio}
                                    </p>

                                    {/* Achievements */}
                                    <div className="space-y-2">
                                        <p className="text-sm font-semibold text-white mb-3 flex items-center">
                                            <Trophy className="h-4 w-4 mr-2 text-yellow-500" />
                                            Prestaties
                                        </p>
                                        <ul className="space-y-2">
                                            {coach.achievements.map((achievement, i) => (
                                                <li key={i} className="flex items-start text-sm text-gray-400">
                                                    <div className="w-1.5 h-1.5 bg-red-600 rounded-full mr-3 mt-2 flex-shrink-0" />
                                                    {achievement}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Philosophy Section */}
            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Onze Filosofie"
                        subtitle="Wat ons anders maakt"
                        centered
                        className="mb-16"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Target className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Individual Attention
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Elke student is uniek. We nemen de tijd om je persoonlijke doelen te begrijpen en je daarnaartoe te coachen.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Award className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Techniek Eerst
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Goede techniek verslaat brute kracht. We bouwen een solide foundation voordat we naar advanced moves gaan.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Users className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">
                                Team Cultuur
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                We zijn een team, geen concurrenten. Iedereen helpt en pusht elkaar om beter te worden.
                            </p>
                        </motion.div>
                    </div>
                </Container>
            </Section>

            {/* CTA */}
            <Section className="bg-zinc-950">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Kom kennismaken met onze coaches
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Ervaar zelf hoe onze coaches je begeleiden naar jouw doelen.
                            Eerste les is altijd gratis.
                        </p>
                        <a
                            href="/contact"
                            className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                        >
                            Plan je gratis proefles
                        </a>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}