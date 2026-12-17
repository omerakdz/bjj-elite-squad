"use client";

import { useState } from "react";
import { Container } from "@/components/Shared/Container";
import { PageHeader } from "@/components/Shared/PageHeader";
import { TrialBand } from "@/components/Shared/TrialBand";
import { EditFighterModal } from "@/components/EditFighterModal";
import { AddFighterModal } from "@/components/AddFighterModal";
import { ConfirmDeleteModal } from "@/components/ConfirmDeleteModal";
import { CategorySelector } from "@/components/fighters/CategorySelector";
import { FighterGrid } from "@/components/fighters/FighterGrid";
import { useFighters } from "@/hooks/useFighters";
import { usePagination } from "@/hooks/usePagination";
import { useAdmin } from "@/contexts/AdminContext";
import { Fighter } from "@/types";

const FIGHTERS_PER_PAGE = 12;

export default function FightersPage() {
    const [category, setCategory] = useState<"kids" | "adults">("adults");
    const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [fighterToDelete, setFighterToDelete] = useState<{
        id: number;
        name: string;
    } | null>(null);

    const { isAdminMode } = useAdmin();
    const { fighters, isLoading, saveFighter, deleteFighter, reloadCategory } =
        useFighters(category);

    const pagination = usePagination<Fighter>({
        itemsPerPage: FIGHTERS_PER_PAGE,
    });

    const paginatedFighters = pagination.getPaginatedItems(fighters);
    const totalPages = pagination.getTotalPages(fighters);

    const handleCategoryChange = (newCategory: "kids" | "adults") => {
        setCategory(newCategory);
        pagination.resetPage();
    };

    const handleFighterClick = (fighter: Fighter) => {
        if (!isAdminMode) return;
        setSelectedFighter(fighter);
        setIsModalOpen(true);
    };

    const handleDeleteFighter = (
        fighterId: number,
        fighterName: string,
        e: React.MouseEvent
    ) => {
        e.stopPropagation();
        setFighterToDelete({ id: fighterId, name: fighterName });
    };

    const confirmDeleteFighter = async () => {
        if (!fighterToDelete) return;
        await deleteFighter(fighterToDelete.id);
        setFighterToDelete(null);
    };

    const handleAddSuccess = async () => {
        await reloadCategory(category);
    };

    return (
        <>
            <EditFighterModal
                fighter={selectedFighter}
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedFighter(null);
                }}
                onSave={saveFighter}
                category={category}
            />

            <AddFighterModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                category={category}
                onSuccess={handleAddSuccess}
            />

            {fighterToDelete && (
                <ConfirmDeleteModal
                    title="Verwijder Fighter"
                    message={`Ben je zeker dat je ${fighterToDelete.name} wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt.`}
                    onConfirm={confirmDeleteFighter}
                    onCancel={() => setFighterToDelete(null)}
                />
            )}

            <PageHeader title="Vechters" image="podium" imagePosition="55% 0%">
                <p>
                    Van lokale toernooien tot internationale kampioenschappen: zij komen uit
                    voor BJJ Elite Squad.
                </p>
            </PageHeader>

            <Container className="py-16 md:py-24">
                <CategorySelector
                    category={category}
                    onCategoryChange={handleCategoryChange}
                />

                {isAdminMode && (
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-mat p-5">
                        <p>
                            <strong>Trainermodus.</strong> Je kunt vechters toevoegen, bewerken
                            en verwijderen.
                        </p>
                        <button onClick={() => setIsAddModalOpen(true)} className="btn btn-red">
                            Vechter toevoegen
                        </button>
                    </div>
                )}

                <h2 className="sr-only">
                    {category === "kids" ? "Vechters jonger dan 16" : "Vechters van 16 jaar en ouder"}
                </h2>

                <div className="mt-10">
                    <FighterGrid
                        fighters={paginatedFighters}
                        isLoading={isLoading}
                        currentPage={pagination.currentPage}
                        totalPages={totalPages}
                        gridRef={pagination.gridRef}
                        onPageChange={pagination.handlePageChange}
                        onFighterClick={handleFighterClick}
                        isAdminMode={isAdminMode}
                        onDelete={handleDeleteFighter}
                    />
                </div>
            </Container>

            <TrialBand />
        </>
    );
}
