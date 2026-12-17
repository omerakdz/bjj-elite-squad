import { SITE_CONFIG } from "@/lib/constants";

export function GoogleMaps() {
    const location = SITE_CONFIG.locations[0];
    // Simple Google Maps embed without API key requirement
    const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(location.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

    return (
        <div className="py-5">
            <p className="text-steel">Trainingslocatie</p>
            <p className="mt-1">
                <a
                    href={location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                >
                    {location.address}
                </a>
            </p>
            <iframe
                src={mapEmbedUrl}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Kaart van ${location.address}`}
                className="mt-5 aspect-[4/3] w-full bg-mat grayscale invert-[0.9]"
            />
        </div>
    );
}
