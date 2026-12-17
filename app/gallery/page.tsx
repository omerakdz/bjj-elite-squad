"use client";

import { useState } from "react";
import { Container } from "@/components/Shared/Container";
import { PageHeader } from "@/components/Shared/PageHeader";
import { useAdmin } from "@/contexts/AdminContext";
import { AddGallerySectionModal } from "@/components/AddGallerySectionModal";
import { ConfirmDeleteModal } from "@/components/ConfirmDeleteModal";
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

    return (
        <>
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

            <PageHeader title="Galerij" image="duel" imagePosition="50% 12%">
                <p>Foto&apos;s van trainingen, wedstrijden en het team.</p>
            </PageHeader>

            <Container className="py-12 md:py-20">
                {isAdminMode && (
                    <button onClick={() => setShowAddModal(true)} className="btn btn-red mb-8">
                        Album toevoegen
                    </button>
                )}

                {loading ? (
                    <p role="status" className="py-10">
                        Laden...
                    </p>
                ) : sections.length === 0 ? (
                    <p className="py-10 text-lg">Er zijn nog geen albums.</p>
                ) : (
                    <ul>
                        {sections.map((section) => (
                            <GallerySectionCard
                                key={section.id}
                                section={section}
                                isAdminMode={isAdminMode}
                                onDelete={handleDeleteSection}
                            />
                        ))}
                    </ul>
                )}
            </Container>
        </>
    );
}
