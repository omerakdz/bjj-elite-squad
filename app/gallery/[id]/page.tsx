"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Lightbox } from "@/components/Lightbox";
import { ArrowLeft, Camera } from "lucide-react";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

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

export default function AlbumPage() {
  const params = useParams();
  const albumId = Number(params.id);

  const [section, setSection] = useState<GallerySection | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const response = await fetch("/api/gallery");
        if (response.ok) {
          const result = await response.json();
          const found = (result.data || []).find(
            (s: GallerySection) => s.id === albumId
          );
          setSection(found || null);
        }
      } catch (error) {
        console.error("Error fetching album:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlbum();
  }, [albumId]);

  const images = section?.images.map((img) => img.image_url) || [];

  return (
    <div className="pt-20 min-h-screen bg-zinc-950">
      <Section className="bg-gradient-to-br from-black via-zinc-950 to-black !pb-8">
        <Container>
          {/* Back Link */}
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Terug naar galerij
          </Link>

          {loading ? (
            <div className="text-center text-gray-400 py-12">Loading...</div>
          ) : !section ? (
            <div className="text-center text-gray-400 py-12">
              <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl">Album niet gevonden</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
                {section.title}
              </h1>
              {section.description && (
                <p className="text-lg text-gray-400 max-w-3xl text-pretty">
                  {section.description}
                </p>
              )}
              <p className="text-sm text-gray-500 mt-4">
                {section.images.length}{" "}
                {section.images.length === 1 ? "foto" : "foto's"}
              </p>
            </motion.div>
          )}
        </Container>
      </Section>

      {/* Photo Grid */}
      {!loading && section && section.images.length > 0 && (
        <Section className="bg-zinc-950 !pt-4">
          <Container>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {section.images.map((image, index) => (
                <motion.button
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (index % 8) * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-zinc-900 cursor-pointer"
                  aria-label={`Bekijk foto ${index + 1}`}
                >
                  <Image
                    src={image.image_url}
                    alt={image.caption || `BJJ Elite Squad training foto ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                  {image.caption && (
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-sm font-medium line-clamp-2">
                        {image.caption}
                      </p>
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Empty state */}
      {!loading && section && section.images.length === 0 && (
        <Section className="bg-zinc-950 !pt-4">
          <Container>
            <div className="text-center text-gray-500 py-12">
              <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl">Geen foto&apos;s in dit album</p>
            </div>
          </Container>
        </Section>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
