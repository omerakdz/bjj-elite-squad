"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { MapPin, Phone, Mail, Instagram, Send, Clock } from "lucide-react";

export default function ContactPage() {
    const [selectedLocation, setSelectedLocation] = useState<'lier' | 'hoboken'>('lier');
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        interest: "gi"
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission (integrate with your backend/email service)
        console.log("Form submitted:", formData);
        alert("Bedankt voor je bericht! We nemen zo snel mogelijk contact op.");
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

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
                            <Send className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                We staan voor je klaar
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Neem Contact Op
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Vragen over training, lidmaatschap of gewoon langskomen voor een proefles?
                            We helpen je graag verder.
                        </p>
                    </motion.div>
                </Container>
            </Section>

            {/* Contact Form & Info */}
            <Section className="bg-zinc-950">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
                                <h2 className="text-2xl font-bold text-white mb-6">
                                    Plan je gratis proefles
                                </h2>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name */}
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                            Naam *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                            placeholder="Je volledige naam"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                            placeholder="je@email.com"
                                        />
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                                            Telefoon
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                            placeholder="+31 6 12345678"
                                        />
                                    </div>

                                    {/* Interest */}
                                    <div>
                                        <label htmlFor="interest" className="block text-sm font-medium text-gray-300 mb-2">
                                            Interesse in
                                        </label>
                                        <select
                                            id="interest"
                                            name="interest"
                                            value={formData.interest}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                        >
                                            <option value="gi">Gi Jiu-Jitsu</option>
                                            <option value="nogi">No-Gi Jiu-Jitsu</option>
                                            <option value="wrestling">Wrestling</option>
                                            <option value="all">Alles</option>
                                        </select>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                                            Bericht (optioneel)
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={4}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all resize-none"
                                            placeholder="Vertel ons iets over jezelf of stel een vraag..."
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-lg font-semibold transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-2 shadow-lg shadow-red-600/30"
                                    >
                                        <Send className="h-5 w-5" />
                                        <span>Verstuur Bericht</span>
                                    </button>
                                </form>
                            </div>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="space-y-8"
                        >
                            {/* Address */}
                            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <MapPin className="h-6 w-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-white font-semibold mb-3">Locaties</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-white font-medium text-sm mb-1">Lier</p>
                                                <p className="text-gray-400 text-sm">
                                                    Kesselsesteenweg 87, 2500 Lier
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-white font-medium text-sm mb-1">Hoboken</p>
                                                <p className="text-gray-400 text-sm">
                                                    Hertoglei 1, 2660 Antwerpen
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Phone className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-2">Telefoon & WhatsApp</h3>
                                        <a
                                            href={`tel:${SITE_CONFIG.contact.phone}`}
                                            className="text-gray-400 hover:text-white transition-colors block mb-2"
                                        >
                                            {SITE_CONFIG.contact.phone}
                                        </a>
                                        <a
                                            href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block mt-1 text-green-500 hover:text-green-400 transition-colors text-sm font-medium"
                                        >
                                            Chat via WhatsApp →
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Mail className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-2">Email</h3>
                                        <a
                                            href={`mailto:${SITE_CONFIG.contact.email}`}
                                            className="text-gray-400 hover:text-white transition-colors"
                                        >
                                            {SITE_CONFIG.contact.email}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Social */}
                            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-pink-700 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Instagram className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-2">Social Media</h3>
                                        <a
                                            href={`https://instagram.com/${SITE_CONFIG.contact.instagram.replace('@', '')}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-white transition-colors block"
                                        >
                                            {SITE_CONFIG.contact.instagram}
                                        </a>
                                    </div>
                                </div>
                            </div>


                        </motion.div>
                    </div>
                </Container>
            </Section>

            {/* Map Section */}
            <Section className="bg-black">
                <Container>
                    <Heading
                        title="Vind Ons"
                        subtitle="Bezoek één van onze locaties"
                        className="mb-12"
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        {/* Location Tabs */}
                        <div className="flex justify-center gap-4 mb-8">
                            <button
                                onClick={() => setSelectedLocation('lier')}
                                className={`px-8 py-3 rounded-lg font-semibold transition-all ${selectedLocation === 'lier'
                                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                                        : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800 border border-zinc-800'
                                    }`}
                            >
                                📍 Lier
                            </button>
                            <button
                                onClick={() => setSelectedLocation('hoboken')}
                                className={`px-8 py-3 rounded-lg font-semibold transition-all ${selectedLocation === 'hoboken'
                                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                                        : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800 border border-zinc-800'
                                    }`}
                            >
                                📍 Hoboken
                            </button>
                        </div>

                        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 overflow-hidden">
                            {selectedLocation === 'lier' ? (
                                <div className="space-y-4">
                                    <div className="text-center pb-2">
                                        <h3 className="text-white font-semibold text-lg">Lier Locatie</h3>
                                        <p className="text-gray-400 text-sm">Kesselsesteenweg 87, 2500 Lier</p>
                                    </div>
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2509.123!2d4.571!3d51.124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDA3JzI2LjQiTiA0wrAzNCcxNS42IkU!5e0!3m2!1snl!2sbe!4v1234567890!5m2!1snl!2sbe"
                                        width="100%"
                                        height="450"
                                        style={{ border: 0, borderRadius: '0.5rem' }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="w-full"
                                    />
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="text-center pb-2">
                                        <h3 className="text-white font-semibold text-lg">Hoboken Locatie</h3>
                                        <p className="text-gray-400 text-sm">Hertoglei 1, 2660 Antwerpen</p>
                                    </div>
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2509.456!2d4.345!3d51.183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDEwJzU4LjgiTiA0wrAyMCc0Mi4wIkU!5e0!3m2!1snl!2sbe!4v1234567890!5m2!1snl!2sbe"
                                        width="100%"
                                        height="450"
                                        style={{ border: 0, borderRadius: '0.5rem' }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="w-full"
                                    />
                                </div>
                            )}
                        </div>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}