"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { EditFighterModal } from "@/components/EditFighterModal";
import { AddFighterModal } from "@/components/AddFighterModal";
import { ConfirmDeleteModal } from "@/components/ConfirmDeleteModal";
import { FightersHero } from "@/components/fighters/FightersHero";
import { AdminInfoBanner } from "@/components/fighters/AdminInfoBanner";
import { CategorySelector } from "@/components/fighters/CategorySelector";
import { FighterGrid } from "@/components/fighters/FighterGrid";
import { FighterStats } from "@/components/fighters/FighterStats";
import { FightersCTA } from "@/components/fighters/FightersCTA";
import { useFighters } from "@/hooks/useFighters";
import { usePagination } from "@/hooks/usePagination";
import { useAdmin } from "@/contexts/AdminContext";
import { Fighter } from "@/types";

const FIGHTERS_PER_PAGE = 6;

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
    const { fighters, saveFighter, deleteFighter, reloadCategory } =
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
        <div className="pt-20">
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

            <FightersHero />

            {isAdminMode && <AdminInfoBanner />}

            <Section className="bg-black">
                <Container>
                    <CategorySelector
                        category={category}
                        onCategoryChange={handleCategoryChange}
                    />

                    {isAdminMode && (
                        <div className="flex justify-center mb-6">
                            <button
                                onClick={() => setIsAddModalOpen(true)}
                                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105"
                            >
                                <Plus className="h-5 w-5" />
                                Nieuwe Fighter Toevoegen
                            </button>
                        </div>
                    )}

                    <Heading
                        title={
                            category === "kids"
                                ? "Jonge Kampioenen (16-)"
                                : "Elite Vechters (16+)"
                        }
                        subtitle={
                            category === "kids"
                                ? "Onze toekomstige sterren"
                                : "Onze competitie warriors"
                        }
                        centered
                        className="mb-8 md:mb-12"
                    />

                    <FighterGrid
                        fighters={paginatedFighters}
                        currentPage={pagination.currentPage}
                        totalPages={totalPages}
                        gridRef={pagination.gridRef}
                        onPageChange={pagination.handlePageChange}
                        onFighterClick={handleFighterClick}
                        isAdminMode={isAdminMode}
                        onDelete={handleDeleteFighter}
                    />

                    <FighterStats />
                </Container>
            </Section>

            <FightersCTA />
        </div>
    );
}
