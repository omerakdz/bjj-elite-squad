import { motion } from "motion/react";
import { MapPin, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function GoogleMaps() {
    const location = SITE_CONFIG.locations[0];
    // Simple Google Maps embed without API key requirement
    const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(location.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden"
        >
            <div className="aspect-video relative">
                <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Locatie van ${location.name}`}
                    className="absolute inset-0"
                />
            </div>

            <div className="p-6">
                <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-linear-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center shrink-0">
                            <MapPin className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-white font-semibold mb-1">{location.name}</h3>
                            <p className="text-gray-400 text-sm">{location.address}</p>
                        </div>
                    </div>
                    <a
                        href={location.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                        aria-label="Open in Google Maps"
                    >
                        <ExternalLink className="h-5 w-5" />
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
