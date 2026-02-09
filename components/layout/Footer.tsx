import Link from "next/link";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { SITE_CONFIG, NAVIGATION } from "@/lib/constants";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-black border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white">
                            {SITE_CONFIG.name}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {SITE_CONFIG.tagline}
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href={`https://instagram.com/${SITE_CONFIG.contact.instagram.replace('@', '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-red-500 transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a
                                href={`mailto:${SITE_CONFIG.contact.email}`}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                                aria-label="Email"
                            >
                                <Mail className="h-5 w-5" />
                            </a>
                            <a
                                href={`tel:${SITE_CONFIG.contact.phone}`}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                                aria-label="Telefoon"
                            >
                                <Phone className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Navigatie</h4>
                        <ul className="space-y-2">
                            {NAVIGATION.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-400 hover:text-white transition-colors text-sm"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Training Info */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Training</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>Gi Jiu-Jitsu</li>
                            <li>No-Gi Jiu-Jitsu</li>
                            <li>Open Mat</li>
                            <li>Kids Training</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start space-x-2 text-gray-400">
                                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span>{SITE_CONFIG.contact.address}</span>
                            </li>
                            <li className="flex items-center space-x-2 text-gray-400">
                                <Phone className="h-4 w-4 flex-shrink-0" />
                                <a href={`tel:${SITE_CONFIG.contact.phone}`} className="hover:text-white transition-colors">
                                    {SITE_CONFIG.contact.phone}
                                </a>
                            </li>
                            <li className="flex items-center space-x-2 text-gray-400">
                                <Mail className="h-4 w-4 flex-shrink-0" />
                                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white transition-colors">
                                    {SITE_CONFIG.contact.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-gray-400 text-sm">
                            © {currentYear} {SITE_CONFIG.name}. Alle rechten voorbehouden.
                        </p>
                        <div className="flex space-x-6 text-sm">
                            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                                Privacy
                            </Link>
                            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                                Voorwaarden
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
