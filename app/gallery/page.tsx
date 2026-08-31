"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { useAdmin } from "@/contexts/AdminContext";
import { AddGallerySectionModal } from "@/components/AddGallerySectionModal";
import { ConfirmDeleteModal } from "@/components/ConfirmDeleteModal";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GallerySectionCard } from "@/components/gallery/GallerySectionCard";
import { useGallery } from "@/hooks/useGallery";

export default function GalleryPage() {
    const { isAdminMode } = useAdmin();
    const { sections, loading, fetchSections, deleteSection } = useGallery();
    const [showAddModal, setShowAddModal] = useState(false);
    const [sectionToDelete, setSectionToDelete] = useState<{
        id: number;
        title: string;
    } | null>(null);

    const handleDeleteSection = (sectionId: number, sectionTitle: string) => {
        setSectionToDelete({ id: sectionId, title: sectionTitle });
    };

    const confirmDeleteSection = async () => {
        if (!sectionToDelete) return;

        const result = await deleteSection(sectionToDelete.id);
        if (!result.success) {
            alert(`Fout bij verwijderen sectie: ${result.error}`);
        }
        setSectionToDelete(null);
    };

    const handleAddSuccess = () => {
        setShowAddModal(false);
        fetchSections();
    };

    if (loading) {
        return (
            <div className="pt-20 min-h-screen flex items-center justify-center">
                <p className="text-gray-400">Laden...</p>
            </div>
        );
    }

    return (
        <div className="pt-20">
            <AddGallerySectionModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                onSuccess={handleAddSuccess}
            />

            {sectionToDelete && (
                <ConfirmDeleteModal
                    title="Verwijder Sectie"
                    message={`Ben je zeker dat je "${sectionToDelete.title}" wilt verwijderen? Alle foto's in deze sectie worden ook verwijderd.`}
                    onConfirm={confirmDeleteSection}
                    onCancel={() => setSectionToDelete(null)}
                />
            )}

            <GalleryHero />

            <Section className="bg-zinc-950">
                <Container>
                    {isAdminMode && (
                        <div className="flex justify-center mb-8">
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105"
                            >
                                <Plus className="h-5 w-5" />
                                Nieuwe Sectie Toevoegen
                            </button>
                        </div>
                    )}

                    {sections.length === 0 ? (
                        <div className="text-center py-16">
                            <p className="text-gray-400 text-lg">
                                Er zijn nog geen gallerij secties.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {sections.map((section, index) => (
                                <GallerySectionCard
                                    key={section.id}
                                    section={section}
                                    index={index}
                                    isAdminMode={isAdminMode}
                                    onDelete={handleDeleteSection}
                                />
                            ))}
                        </div>
                    )}
                </Container>
            </Section>
        </div>
    );
}
