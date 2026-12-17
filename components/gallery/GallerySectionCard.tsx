import Image from "next/image";
import Link from "next/link";
import type { GallerySection } from "@/types";

interface GallerySectionCardProps {
    section: GallerySection;
    isAdminMode: boolean;
    onDelete: (sectionId: number, sectionTitle: string) => void;
}

export function GallerySectionCard({
    section,
    isAdminMode,
    onDelete,
}: GallerySectionCardProps) {
    const count = section.images.length;
    // One or two photos are usually wide group shots, so they get more room.
    const tile = count === 1
        ? "col-span-2 aspect-[3/2] sm:col-span-3"
        : count === 2
            ? "aspect-square sm:col-span-2 sm:aspect-[3/2]"
            : "aspect-[4/5]";

    return (
        <li className="photo-host grid gap-x-10 gap-y-6 border-b border-line py-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
                <h2 className="display text-5xl md:text-7xl">
                    <Link href={`/gallery/${section.id}`}>
                        {section.title}
                    </Link>
                </h2>
                {section.description && <p className="mt-3 text-steel">{section.description}</p>}
                <Link href={`/gallery/${section.id}`} className="link mt-4 inline-block py-2">
                    {count === 1 ? "Bekijk de foto" : `Bekijk alle ${count} foto's`}
                </Link>
                {isAdminMode && (
                    <button
                        onClick={() => onDelete(section.id, section.title)}
                        className="mt-2 block cursor-pointer py-1 text-sm font-semibold text-[#ff5a5f] underline"
                    >
                        Album verwijderen
                    </button>
                )}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-8">
                {section.images.slice(0, 4).map((image, index) => (
                    <div key={image.id} className={`relative overflow-clip bg-mat ${tile}`}>
                        <Image
                            src={image.image_url}
                            alt={image.caption || `${section.title.trim()}, foto ${index + 1}`}
                            fill
                            className="photo object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 45vw"
                        />
                    </div>
                ))}
            </div>
        </li>
    );
}
