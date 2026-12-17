"use client";

import Image from "next/image";
import { Container } from "@/components/Shared/Container";
import { Lightbox } from "@/components/Lightbox";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import type { GallerySection } from "@/types";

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
    <>
      <Container className="pt-32 pb-20 md:pb-28">
        <Link href="/gallery" className="link inline-block">
          Alle albums
        </Link>

        {loading ? (
          <p role="status" className="py-12">
            Laden...
          </p>
        ) : !section ? (
          <h1 className="display mt-8 text-5xl">Dit album bestaat niet</h1>
        ) : (
          <>
            <h1 className="display mt-10 text-[clamp(4rem,12vw,11rem)]">{section.title}</h1>
            <p className="mt-4 mb-10 max-w-2xl text-lg text-steel">
              {section.description && <>{section.description}, </>}
              {section.images.length} {section.images.length === 1 ? "foto" : "foto's"}
            </p>

            {section.images.length === 0 && (
              <p className="py-10 text-lg">
                Er staan nog geen foto&apos;s in dit album.
              </p>
            )}

            <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
              {section.images.map((image, index) => (
                <li key={image.id} className="photo-host">
                  <button
                    onClick={() => setLightboxIndex(index)}
                    className="relative block aspect-square w-full cursor-pointer overflow-hidden bg-mat"
                    aria-label={`Bekijk foto ${index + 1}`}
                  >
                    <Image
                      src={image.image_url}
                      alt={image.caption || `${section.title.trim()}, foto ${index + 1}`}
                      fill
                      className="photo object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </Container>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
