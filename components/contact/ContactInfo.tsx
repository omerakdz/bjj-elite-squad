import { motion } from "motion/react";
import { MapPin, Mail, Instagram, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const contactMethods = [
    {
        icon: MapPin,
        title: "Locaties",
        gradient: "from-red-600 to-red-700",
        content: (
            <div className="space-y-4">
                {SITE_CONFIG.locations.map((location) => (
                    <div key={location.name}>
                        <p className="text-white font-medium text-sm mb-1">
                            {location.name}
                        </p>
                        <p className="text-gray-400 text-sm">{location.address}</p>
                    </div>
                ))}
            </div>
        ),
    },
    {
        icon: Mail,
        title: "Email",
        gradient: "from-yellow-600 to-yellow-700",
        content: (
            <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-gray-400 hover:text-white transition-colors"
            >
                {SITE_CONFIG.contact.email}
            </a>
        ),
    },
    {
        icon: Instagram,
        title: "Instagram",
        gradient: "from-pink-600 to-purple-700",
        content: (
            <a
                href={`https://instagram.com/${SITE_CONFIG.contact.instagram.replace(
                    "@",
                    ""
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
            >
                {SITE_CONFIG.contact.instagram}
            </a>
        ),
    },
    {
        icon: Clock,
        title: "Openingstijden",
        gradient: "from-blue-600 to-blue-700",
        content: (
            <div className="space-y-2">
                {Object.entries(SITE_CONFIG.openingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                        <span className="text-gray-300 capitalize">{day}</span>
                        <span className="text-gray-400">{hours || "Gesloten"}</span>
                    </div>
                ))}
            </div>
        ),
    },
];

export function ContactInfo() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-8"
        >
            {contactMethods.map((method) => (
                <div
                    key={method.title}
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8"
                >
                    <div className="flex items-start space-x-4">
                        <div
                            className={`w-12 h-12 bg-linear-to-br ${method.gradient} rounded-lg flex items-center justify-center shrink-0`}
                        >
                            <method.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-white font-semibold mb-2">{method.title}</h3>
                            {method.content}
                        </div>
                    </div>
                </div>
            ))}
        </motion.div>
    );
}
