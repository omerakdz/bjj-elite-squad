"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { MapPin, Mail, Instagram, Send, Clock } from "lucide-react";

export default function ContactPage() {
    const [selectedLocation, setSelectedLocation] = useState<'lier' | 'hoboken'>('lier');
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
        interest: "gi"
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSubmitStatus('success');
                // Reset form
                setFormData({
                    name: "",
                    email: "",
                    message: "",
                    interest: "gi"
                });
                // Auto-hide success message after 10 seconds
                setTimeout(() => setSubmitStatus('idle'), 10000);
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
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

                                {/* Success Message */}
                                {submitStatus === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="mb-6 bg-green-600/10 border border-green-600/30 rounded-lg p-4 flex items-start space-x-3"
                                    >
                                        <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-green-400 font-semibold mb-1">Bericht verzonden!</h3>
                                            <p className="text-green-300/80 text-sm">
                                                Bedankt voor je bericht! Je ontvangt een bevestigingsmail en we nemen zo snel mogelijk contact op.
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => setSubmitStatus('idle')}
                                            className="text-green-400 hover:text-green-300 transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </motion.div>
                                )}

                                {/* Error Message */}
                                {submitStatus === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="mb-6 bg-red-600/10 border border-red-600/30 rounded-lg p-4 flex items-start space-x-3"
                                    >
                                        <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-red-400 font-semibold mb-1">Er ging iets mis</h3>
                                            <p className="text-red-300/80 text-sm">
                                                Er is een fout opgetreden. Probeer het later opnieuw of neem direct contact met ons op.
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => setSubmitStatus('idle')}
                                            className="text-red-400 hover:text-red-300 transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </motion.div>
                                )}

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
                                        disabled={isSubmitting}
                                        className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-lg font-semibold transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-2 shadow-lg shadow-red-600/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                    >
                                        <Send className="h-5 w-5" />
                                        <span>{isSubmitting ? 'Versturen...' : 'Verstuur Bericht'}</span>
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