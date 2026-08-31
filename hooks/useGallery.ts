import { useState, useEffect } from "react";
import { useAdmin } from "@/contexts/AdminContext";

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

export function useGallery() {
  const [sections, setSections] = useState<GallerySection[]>([]);
  const [loading, setLoading] = useState(true);
  const { getAuthHeaders } = useAdmin();

  const fetchSections = async () => {
    try {
      const response = await fetch("/api/gallery");
      if (response.ok) {
        const result = await response.json();
        setSections(result.data || []);
      }
    } catch (error) {
      console.error("Error fetching gallery sections:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  const deleteSection = async (sectionId: number) => {
    try {
      const response = await fetch("/api/gallery", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ sectionId }),
      });

      if (response.ok) {
        await fetchSections();
        return { success: true };
      } else {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.error || "Onbekende fout",
        };
      }
    } catch (error) {
      console.error("Error deleting section:", error);
      return { success: false, error: "Netwerkfout" };
    }
  };

  return {
    sections,
    loading,
    fetchSections,
    deleteSection,
  };
}
