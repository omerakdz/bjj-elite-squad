"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Heading } from "@/components/Shared/Heading";
import { Trophy, Scale, Award, Target, ChevronLeft, ChevronRight, Edit, Plus, Trash2 } from "lucide-react";
import { getBeltColor } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import { EditFighterModal } from "@/components/EditFighterModal";
import { AddFighterModal } from "@/components/AddFighterModal";
import { ConfirmDeleteModal } from "@/components/ConfirmDeleteModal";
import { Fighter } from "@/types";
import { useAdmin } from "@/contexts/AdminContext";



export default function FightersPage() {
    const [category, setCategory] = useState<"kids" | "adults">("adults");
    const [kidsPage, setKidsPage] = useState(0);
    const [adultsPage, setAdultsPage] = useState(0);
    const [kidsFighters, setKidsFighters] = useState<Fighter[]>([]);
    const [adultsFighters, setAdultsFighters] = useState<Fighter[]>([]);
    const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [fighterToDelete, setFighterToDelete] = useState<{ id: number; name: string } | null>(null);
    const { isAdminMode, getAuthHeaders } = useAdmin();
    const FIGHTERS_PER_PAGE = 6;
    const gridRef = useRef<HTMLDivElement>(null);

    // Preload all images on mount to prevent loading lag
    useEffect(() => {
        const preloadImages = () => {
            const allFighters = [...kidsFighters, ...adultsFighters];
            allFighters.forEach((fighter) => {
                const img = new window.Image();
                img.src = fighter.image;
            });
        };

        if (kidsFighters.length > 0 || adultsFighters.length > 0) {
            preloadImages();
        }
    }, [kidsFighters, adultsFighters]);

    // Load fighter data from Supabase on mount
    useEffect(() => {
        const loadFighterData = async () => {
            setIsLoading(true);
            try {
                // Fetch kids fighters
                const kidsResponse = await fetch("/api/fighters?category=kids");
                const kidsData = await kidsResponse.json();

                // Fetch adults fighters
                const adultsResponse = await fetch("/api/fighters?category=adults");
                const adultsData = await adultsResponse.json();

                // Use Supabase data if available
                if (kidsData.success) {
                    // Sort by ID to maintain consistent order
                    const sortedKids = kidsData.data.length > 0
                        ? [...kidsData.data].sort((a: Fighter, b: Fighter) => a.id - b.id)
                        : [];
                    setKidsFighters(sortedKids);
                } else {
                    setKidsFighters([]);
                }

                if (adultsData.success) {
                    // Sort by ID to maintain consistent order
                    const sortedAdults = adultsData.data.length > 0
                        ? [...adultsData.data].sort((a: Fighter, b: Fighter) => a.id - b.id)
                        : [];
                    setAdultsFighters(sortedAdults);
                } else {
                    setAdultsFighters([]);
                }
            } catch (error) {
                console.error("Error loading fighter data:", error);
                // Set empty arrays if API fails
                setKidsFighters([]);
                setAdultsFighters([]);
            } finally {
                setIsLoading(false);
            }
        };

        loadFighterData();
    }, []);

    // Reload data when admin mode changes (when trainer logs out)
    useEffect(() => {
        const reloadData = async () => {
            try {
                // Fetch kids fighters
                const kidsResponse = await fetch("/api/fighters?category=kids");
                const kidsData = await kidsResponse.json();

                // Fetch adults fighters
                const adultsResponse = await fetch("/api/fighters?category=adults");
                const adultsData = await adultsResponse.json();

                // Use Supabase data if available
                if (kidsData.success) {
                    const sortedKids = kidsData.data.length > 0
                        ? [...kidsData.data].sort((a: Fighter, b: Fighter) => a.id - b.id)
                        : [];
                    setKidsFighters(sortedKids);
                }

                if (adultsData.success) {
                    const sortedAdults = adultsData.data.length > 0
                        ? [...adultsData.data].sort((a: Fighter, b: Fighter) => a.id - b.id)
                        : [];
                    setAdultsFighters(sortedAdults);
                }
            } catch (error) {
                console.error("Error reloading fighter data:", error);
            }
        };

        reloadData();
    }, [isAdminMode]);

    // Save fighter updates to Supabase
    const handleSaveFighter = async (fighterId: number, updatedData: Partial<Fighter>) => {
        if (!isAdminMode) {
            alert("Alleen de trainer kan vechters aanpassen.");
            return;
        }
        try {
            // Save to Supabase via API
            const response = await fetch("/api/fighters/update", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...getAuthHeaders()
                },
                body: JSON.stringify({
                    fighterId,
                    category,
                    data: updatedData,
                }),
            });

            if (response.ok) {
                // Update local state
                if (category === "kids") {
                    const updated = kidsFighters.map((f) =>
                        f.id === fighterId ? { ...f, ...updatedData } : f
                    );
                    setKidsFighters(updated);
                } else {
                    const updated = adultsFighters.map((f) =>
                        f.id === fighterId ? { ...f, ...updatedData } : f
                    );
                    setAdultsFighters(updated);
                }
                // Show success message
                alert("Je gegevens zijn succesvol bijgewerkt! 🥋");
            } else {
                const errorData = await response.json();
                console.error("Failed to save fighter data:", errorData);
                alert("Er ging iets mis bij het opslaan. Probeer het nog eens.");
            }
        } catch (error) {
            console.error("Error saving fighter data:", error);
            alert("Er ging iets mis bij het opslaan. Probeer het nog eens.");
        }
    };

    // Handle fighter card click (only for trainer)
    const handleFighterClick = (fighter: Fighter) => {
        if (!isAdminMode) return;
        setSelectedFighter(fighter);
        setIsModalOpen(true);
    };

    // Handle delete fighter (admin only)
    const handleDeleteFighter = (fighterId: number, fighterName: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setFighterToDelete({ id: fighterId, name: fighterName });
    };

    const confirmDeleteFighter = async () => {
        if (!fighterToDelete) return;

        try {
            const response = await fetch(
                `/api/fighters/delete?fighterId=${fighterToDelete.id}&category=${category}`,
                {
                    method: "DELETE",
                    headers: getAuthHeaders()
                }
            );

            if (response.ok) {
                // Reload fighter data
                const reloadResponse = await fetch(`/api/fighters?category=${category}`);
                const reloadData = await reloadResponse.json();

                if (reloadData.success) {
                    // Sort by ID to maintain consistent order
                    const sortedData = [...reloadData.data].sort((a: Fighter, b: Fighter) => a.id - b.id);
                    if (category === "kids") {
                        setKidsFighters(sortedData);
                    } else {
                        setAdultsFighters(sortedData);
                    }
                }
            }
        } catch (error) {
            console.error("Error deleting fighter:", error);
            alert("Er ging iets mis bij het verwijderen");
        } finally {
            setFighterToDelete(null);
        }
    };

    // Handle add fighter success
    const handleAddSuccess = async () => {
        // Reload fighter data
        try {
            const response = await fetch(`/api/fighters?category=${category}`);
            const data = await response.json();

            if (data.success) {
                // Sort by ID to maintain consistent order
                const sortedData = [...data.data].sort((a: Fighter, b: Fighter) => a.id - b.id);
                if (category === "kids") {
                    setKidsFighters(sortedData);
                } else {
                    setAdultsFighters(sortedData);
                }
            }
        } catch (error) {
            console.error("Error reloading fighters:", error);
        }
    };

    // Pagination logic
    const getTotalPages = (fighters: Fighter[]) =>
        Math.ceil(fighters.length / FIGHTERS_PER_PAGE);
    const getPaginatedFighters = (fighters: Fighter[], page: number) =>
        fighters.slice(page * FIGHTERS_PER_PAGE, (page + 1) * FIGHTERS_PER_PAGE);

    const kidsTotalPages = getTotalPages(kidsFighters);
    const adultsTotalPages = getTotalPages(adultsFighters);
    const paginatedKids = getPaginatedFighters(kidsFighters, kidsPage);
    const paginatedAdults = getPaginatedFighters(adultsFighters, adultsPage);

    // Get current category data
    const currentFighters = category === "kids" ? paginatedKids : paginatedAdults;
    const currentPage = category === "kids" ? kidsPage : adultsPage;
    const currentTotalPages = category === "kids" ? kidsTotalPages : adultsTotalPages;
    const setCurrentPage = category === "kids" ? setKidsPage : setAdultsPage;

    // Scroll to grid when page changes
    const handlePageChange = (newPage: number) => {
        setCurrentPage(newPage);
        // Smooth scroll to fighters grid
        if (gridRef.current) {
            const yOffset = -100; // offset for fixed header
            const y = gridRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    return (
        <div className="pt-20">
            {/* Edit Fighter Modal */}
            <EditFighterModal
                fighter={selectedFighter}
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedFighter(null);
                }}
                onSave={handleSaveFighter}
                category={category}
            />

            {/* Add Fighter Modal */}
            <AddFighterModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                category={category}
                onSuccess={handleAddSuccess}
            />

            {/* Confirm Delete Modal */}
            {fighterToDelete && (
                <ConfirmDeleteModal
                    title="Verwijder Fighter"
                    message={`Ben je zeker dat je ${fighterToDelete.name} wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt.`}
                    onConfirm={confirmDeleteFighter}
                    onCancel={() => setFighterToDelete(null)}
                />
            )}




            {/* Hero Section */}
            <Section className="bg-linear-to-br from-black via-zinc-950 to-black">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
                            <Trophy className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                Onze Champions
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Onze Vechters
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Meet de competitie vechters van BJJ Elite Squad. Van lokale toernooien
                            tot internationale kampioenschappen - dit zijn onze warriors.
                        </p>
                    </motion.div>
                </Container>
            </Section>

            {/* Info Banner (alleen zichtbaar voor trainer) */}
            {isAdminMode && (
                <Section className="bg-zinc-950">
                    <Container>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="mb-8 p-4 md:p-6 bg-linear-to-r from-red-600/10 to-red-700/10 border border-red-600/20 rounded-xl"
                        >
                            <div className="flex items-start gap-3">
                                <Edit className="h-5 w-5 md:h-6 md:w-6 text-red-500 shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-white font-semibold text-base md:text-lg mb-2">
                                        Trainer modus actief
                                    </h3>
                                    <p className="text-gray-400 text-sm md:text-base">
                                        Je kunt nu vechtersprofielen aanpassen.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </Container>
                </Section>
            )}

            {/* Fighters Grid */}
            <Section className="bg-black">
                <Container>
                    {/* Category Selector */}
                    <div className="flex justify-center mb-8 md:mb-12">
                        <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                            <button
                                onClick={() => setCategory("adults")}
                                className={`px-4 md:px-8 py-2 md:py-3 rounded-lg text-sm md:text-base font-semibold transition-all duration-200 ${category === "adults"
                                    ? "bg-red-600 text-white shadow-lg"
                                    : "text-gray-400 hover:text-white"
                                    }`}
                            >
                                Volwassenen (16+)
                            </button>
                            <button
                                onClick={() => setCategory("kids")}
                                className={`px-4 md:px-8 py-2 md:py-3 rounded-lg text-sm md:text-base font-semibold transition-all duration-200 ${category === "kids"
                                    ? "bg-red-600 text-white shadow-lg"
                                    : "text-gray-400 hover:text-white"
                                    }`}
                            >
                                Kids (16-)
                            </button>
                        </div>
                    </div>

                    {/* Admin Add Button */}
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

                    {/* Section Title */}
                    <Heading
                        title={category === "kids" ? "Jonge Kampioenen (16-)" : "Elite Vechters (16+)"}
                        subtitle={category === "kids" ? "Onze toekomstige sterren" : "Onze competitie warriors"}
                        centered
                        className="mb-8 md:mb-12"
                    />

                    {/* Fighters Grid */}
                    <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 min-h-[600px] md:min-h-[800px]">
                        {currentFighters.map((fighter, index) => (
                            <FighterCard
                                key={`${fighter.id}-${currentPage}`}
                                fighter={fighter}
                                index={index}
                                onClick={() => handleFighterClick(fighter)}
                                isAdminMode={isAdminMode}
                                onDelete={(e) => handleDeleteFighter(fighter.id, fighter.name, e)}
                            />
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    {currentTotalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 md:gap-4 mt-8 md:mt-12">
                            <button
                                onClick={() => handlePageChange(Math.max(0, currentPage - 1))}
                                disabled={currentPage === 0}
                                className="p-2 md:p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-red-600/50 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-zinc-800 transition-all duration-200"
                            >
                                <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-white" />
                            </button>

                            <div className="flex items-center gap-2">
                                {Array.from({ length: currentTotalPages }).map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handlePageChange(i)}
                                        className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-200 ${i === currentPage
                                            ? "bg-red-600 w-6 md:w-8"
                                            : "bg-zinc-700 hover:bg-zinc-600"
                                            }`}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={() => handlePageChange(Math.min(currentTotalPages - 1, currentPage + 1))}
                                disabled={currentPage === currentTotalPages - 1}
                                className="p-2 md:p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-red-600/50 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-zinc-800 transition-all duration-200"
                            >
                                <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-white" />
                            </button>
                        </div>
                    )}
                </Container>
            </Section>

            <div className="grid grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                >
                    <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">30+</div>
                    <div className="text-sm text-gray-400">Actieve Vechters</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                >
                    <Award className="h-8 w-8 text-red-500 mx-auto mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">70+</div>
                    <div className="text-sm text-gray-400">Medailles</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl"
                >
                    <Target className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">20+</div>
                    <div className="text-sm text-gray-400">Toernooien</div>
                </motion.div>


            </div>

            {/* CTA Section */}
            <Section className="bg-zinc-950">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-linear-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center"
                    >
                        <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Wil jij ook competitie draaien?
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            We bereiden fighters voor op alle niveaus. Van lokale toernooien
                            tot internationale kampioenschappen - we helpen je om je doelen te bereiken.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/contact"
                                className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                            >
                                Start je competitie journey
                            </a>
                            <a
                                href="/schedule"
                                className="inline-block bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200"
                            >
                                Bekijk trainingsschema
                            </a>
                        </div>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}

// Fighter Card Component
interface FighterCardProps {
    fighter: Fighter;
    index: number;
    onClick: () => void;
    isAdminMode?: boolean;
    onDelete?: (e: React.MouseEvent) => void;
}

function FighterCard({ fighter, index, onClick, isAdminMode, onDelete }: FighterCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            onClick={onClick}
            className="group bg-zinc-900 border border-zinc-800 rounded-xl md:rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/10 cursor-pointer relative"
        >
            {/* Edit Button Overlay (alleen trainer) */}
            {isAdminMode && (
                <div className="absolute top-2 left-2 md:top-4 md:left-4 z-10 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <div className="bg-red-600 hover:bg-red-700 p-2 md:p-2.5 rounded-full shadow-lg">
                        <Edit className="h-3 w-3 md:h-4 md:w-4 text-white" />
                    </div>
                </div>
            )}

            {/* Delete Button (Admin Only) */}
            {isAdminMode && onDelete && (
                <div className="absolute top-2 right-2 md:top-4 md:right-4 z-10 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={onDelete}
                        className="bg-red-600 hover:bg-red-800 p-2 md:p-2.5 rounded-full shadow-lg"
                    >
                        <Trash2 className="h-3 w-3 md:h-4 md:w-4 text-white" />
                    </button>
                </div>
            )}

            {/* Fighter Image */}
            <div className="relative h-48 md:h-80 bg-linear-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center pt-4 md:pt-12">
                    <div className="w-28 h-28 md:w-48 md:h-48 bg-linear-to-br from-red-600 to-red-700 rounded-full overflow-hidden border-2 md:border-4 border-red-600 flex items-center justify-center relative">
                        <Image
                            src={fighter.image}
                            alt={fighter.name}
                            fill
                            sizes="(max-width: 768px) 112px, 192px"
                            className="object-cover"
                            style={{
                                transform: fighter.imageScale ? `scale(${fighter.imageScale})` : undefined,
                                transformOrigin: 'center center',
                                objectPosition: fighter.imagePosition || 'center',
                            }}
                            priority
                            quality={85}
                        />
                    </div>
                </div>

                {/* Belt Badge */}
                <div className={`absolute top-2 right-2 md:top-4 md:right-4 ${getBeltColor(fighter.belt)} backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-md md:rounded-lg border border-white/10`}>
                    <p className="text-xs md:text-sm font-semibold text-white">{fighter.belt}</p>
                </div>
            </div>

            {/* Fighter Info */}
            <div className="p-3 md:p-6">
                <h3 className="text-base md:text-2xl font-bold text-white mb-2 truncate">
                    {fighter.name}
                </h3>

                <div className="space-y-2 md:space-y-3">
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Leeftijd</span>
                        <span className="text-white font-semibold">{fighter.age} jr</span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Gewicht</span>
                        <span className="text-white font-semibold">{fighter.weightClass}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-gray-400">Specialiteit</span>
                        <span className="text-red-500 font-semibold">{fighter.specialty}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
