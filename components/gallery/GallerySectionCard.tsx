import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Images, Trash2, ArrowRight } from "lucide-react";

interface GalleryImage {
    id: number;
    image_url: string;
    caption: string | null;
    order_index: number;
}

interface GallerySection {
    id: number;
    title: string;
    description: string | null;
    order_index: number;
    images: GalleryImage[];
}

interface GallerySectionCardProps {
    section: GallerySection;
    index: number;
    isAdminMode: boolean;
    onDelete: (sectionId: number, sectionTitle: string) => void;
}

export function GallerySectionCard({
    section,
    index,
    isAdminMode,
    onDelete,
}: GallerySectionCardProps) {
    const firstFourImages = section.images.slice(0, 4);
    const remainingCount = Math.max(0, section.images.length - 4);

    return (
        <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300"
        >
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <Images className="h-5 w-5 text-red-500" />
                            <h3 className="text-xl font-bold text-white">{section.title}</h3>
                        </div>
                        {section.description && (
                            <p className="text-gray-400 text-sm">{section.description}</p>
                        )}
                    </div>
                    {isAdminMode && (
                        <button
                            onClick={() => onDelete(section.id, section.title)}
                            className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                        >
                            <Trash2 className="h-4 w-4 text-white" />
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                    {firstFourImages.map((image, imgIndex) => (
                        <div
                            key={image.id}
                            className="relative aspect-square bg-zinc-800 rounded-lg overflow-hidden"
                        >
                            <Image
                                src={image.image_url}
                                alt={image.caption || `Foto ${imgIndex + 1}`}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                sizes="(max-width: 768px) 50vw, 25vw"
                            />
                            {imgIndex === 3 && remainingCount > 0 && (
                                <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                                    <span className="text-white text-2xl font-bold">
                                        +{remainingCount}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <Link
                    href={`/gallery/${section.id}`}
                    className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105"
                >
                    Bekijk Album
                    <ArrowRight className="h-5 w-5" />
                </Link>
            </div>
        </motion.div>
    );
}
