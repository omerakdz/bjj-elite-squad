"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Link from "next/link";
import { Container } from "@/components/Shared/Container";
import { Section } from "@/components/Shared/Section";
import { Camera, Plus, Trash2, Images, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useAdmin } from "@/contexts/AdminContext";
import { AddGallerySectionModal } from "@/components/AddGallerySectionModal";
import { ConfirmDeleteModal } from "@/components/ConfirmDeleteModal";
import { DebugLogger } from "@/components/DebugLogger";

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

export default function GalleryPage() {
    const { isAdminMode, getAuthHeaders } = useAdmin();
    const [sections, setSections] = useState<GallerySection[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [sectionToDelete, setSectionToDelete] = useState<{ id: number; title: string } | null>(null);
    const [showDebug, setShowDebug] = useState(false);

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

    const handleDeleteSection = (sectionId: number, sectionTitle: string) => {
        setSectionToDelete({ id: sectionId, title: sectionTitle });
    };

    const confirmDeleteSection = async () => {
        if (!sectionToDelete) return;

        try {
            const response = await fetch("/api/gallery", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    ...getAuthHeaders()
                },
                body: JSON.stringify({ sectionId: sectionToDelete.id }),
            });

            if (response.ok) {
                fetchSections();
            } else {
                const errorData = await response.json();
                console.error("Delete error:", errorData);
                alert(`Fout bij verwijderen sectie: ${errorData.error || "Onbekende fout"}`);
            }
        } catch (error) {
            console.error("Error deleting section:", error);
            alert("Fout bij verwijderen sectie. Check de console voor details.");
        } finally {
            setSectionToDelete(null);
        }
    };

    const handleAddSuccess = () => {
        setShowAddModal(false);
        fetchSections();
    };

    const testAuth = async () => {
        console.log("Testing auth...");
        const headers = getAuthHeaders();
        console.log("Auth headers:", headers);

        try {
            const response = await fetch("/api/admin/verify", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...headers
                },
                body: JSON.stringify({ pin: sessionStorage.getItem("adminPin") })
            });

            const result = await response.json();
            console.log("Auth test result:", response.status, result);

            if (response.ok) {
                alert("✓ Authenticatie werkt! PIN is correct.");
            } else {
                alert("✗ Authenticatie mislukt: " + (result.error || "Onbekende fout"));
            }
        } catch (error) {
            console.error("Auth test error:", error);
            alert("✗ Fout bij testen: " + error);
        }
    };

    const testUploadAccess = async () => {
        console.log("Testing upload API access...");
        const headers = getAuthHeaders();
        console.log("Using headers:", headers);

        // Create a simple test file (1x1 pixel transparent PNG)
        const testBlob = new Blob([new Uint8Array([
            0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D,
            0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
            0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, 0xC4, 0x89, 0x00, 0x00, 0x00,
            0x0A, 0x49, 0x44, 0x41, 0x54, 0x78, 0x9C, 0x63, 0x00, 0x01, 0x00, 0x00,
            0x05, 0x00, 0x01, 0x0D, 0x0A, 0x2D, 0xB4, 0x00, 0x00, 0x00, 0x00, 0x49,
            0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82
        ])], { type: 'image/png' });

        const formData = new FormData();
        formData.append("file", testBlob, "test.png");
        formData.append("bucket", "gallery");
        formData.append("path", `test_${Date.now()}.png`);

        try {
            const response = await fetch("/api/upload", {
                method: "POST",
                headers: headers,
                body: formData,
            });

            const text = await response.text();
            console.log("Upload test response:", response.status, text);

            if (response.ok) {
                alert("✓ Upload API werkt! Auth is OK.");
            } else {
                alert(`✗ Upload API mislukt (${response.status}): ${text}`);
            }
        } catch (error) {
            console.error("Upload test error:", error);
            alert("✗ Fout bij upload test: " + error);
        }
    };

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <Section className="bg-gradient-to-br from-black via-zinc-950 to-black">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
                            <Camera className="h-4 w-4 text-red-500" />
                            <span className="text-red-500 text-sm font-medium">
                                Onze Momenten
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Galerij
                        </h1>
                        <p className="text-xl text-gray-400 mb-8">
                            Bekijk foto's van onze trainingen, competities en team events.
                            Dit is BJJ Elite Squad in actie.
                        </p>

                        {/* Admin Add Button */}
                        {isAdminMode && (
                            <div className="flex flex-col items-center gap-4">
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    onClick={() => setShowAddModal(true)}
                                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105"
                                >
                                    <Plus className="h-5 w-5" />
                                    Nieuwe Sectie Toevoegen
                                </motion.button>

                                {/* Debug Toggle */}
                                <button
                                    onClick={() => setShowDebug(!showDebug)}
                                    className="text-xs text-gray-500 hover:text-gray-400"
                                >
                                    {showDebug ? "Verberg" : "Toon"} Debug Info
                                </button>

                                {/* Debug Panel */}
                                {showDebug && (
                                    <div className="mt-4 p-4 bg-zinc-900 border border-zinc-800 rounded-lg text-left text-xs font-mono w-full max-w-2xl">
                                        <p className="text-green-400 mb-2">✓ Admin Mode: Active</p>

                                        <div className="flex gap-2 mb-4">
                                            <button
                                                onClick={testAuth}
                                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-sans"
                                            >
                                                Test Authenticatie
                                            </button>
                                            <button
                                                onClick={testUploadAccess}
                                                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm font-sans"
                                            >
                                                Test Upload API
                                            </button>
                                        </div>

                                        <p className="text-gray-400 mb-1">Auth Headers:</p>
                                        <pre className="text-gray-500 bg-black p-2 rounded overflow-x-auto">
                                            {JSON.stringify(getAuthHeaders(), null, 2)}
                                        </pre>
                                        <p className="text-gray-400 mt-2 mb-1">SessionStorage:</p>
                                        <pre className="text-gray-500 bg-black p-2 rounded overflow-x-auto">
                                            {JSON.stringify({
                                                adminMode: typeof window !== 'undefined' ? sessionStorage.getItem('adminMode') : null,
                                                adminPin: typeof window !== 'undefined' ? sessionStorage.getItem('adminPin') ? '***' + sessionStorage.getItem('adminPin')?.slice(-4) : null : null
                                            }, null, 2)}
                                        </pre>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </Container>
            </Section>

            {/* Gallery Sections */}
            <Section className="bg-zinc-950">
                <Container>
                    {loading ? (
                        <div className="text-center text-gray-400 py-12">
                            Loading...
                        </div>
                    ) : sections.length === 0 ? (
                        <div className="text-center text-gray-400 py-12">
                            <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                            <p className="text-xl">Nog geen galerij secties</p>
                            {isAdminMode && (
                                <p className="text-sm mt-2">
                                    Klik op "Nieuwe Sectie Toevoegen" om te beginnen
                                </p>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                            {sections.map((section, index) => (
                                <motion.div
                                    key={section.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: (index % 6) * 0.08, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    className="relative group"
                                >
                                    {/* Admin Delete Button */}
                                    {isAdminMode && (
                                        <button
                                            onClick={() => handleDeleteSection(section.id, section.title)}
                                            className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors shadow-lg"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                            Verwijder
                                        </button>
                                    )}

                                    <Link href={`/gallery/${section.id}`} className="block">
                                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 group-hover:border-zinc-600 transition-all duration-300">
                                            {section.images.length > 0 ? (
                                                <Image
                                                    src={section.images[0].image_url}
                                                    alt={`${section.title} - BJJ Elite Squad galerij`}
                                                    fill
                                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <Camera className="h-16 w-16 text-zinc-700" />
                                                </div>
                                            )}

                                            {/* Gradient overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                                            {/* Photo count badge */}
                                            <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                                                <Images className="h-3.5 w-3.5 text-white" />
                                                <span className="text-white text-xs font-medium">
                                                    {section.images.length}
                                                </span>
                                            </div>

                                            {/* Title & description */}
                                            <div className="absolute inset-x-0 bottom-0 p-5">
                                                <h3 className="text-2xl font-bold text-white mb-1 text-balance">
                                                    {section.title}
                                                </h3>
                                                {section.description && (
                                                    <p className="text-sm text-gray-300 line-clamp-2 text-pretty">
                                                        {section.description}
                                                    </p>
                                                )}
                                                <span className="inline-flex items-center gap-1.5 text-red-500 text-sm font-semibold mt-3 group-hover:gap-2.5 transition-all">
                                                    Bekijk album
                                                    <ArrowRight className="h-4 w-4" />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </Container>
            </Section>

            {/* CTA Section */}
            <Section className="bg-black">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Word deel van onze story
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Jouw foto kan hier staan. Train met ons en word onderdeel van de
                            BJJ Elite Squad familie.
                        </p>
                        <a
                            href="/contact"
                            className="inline-block bg-white hover:bg-gray-100 text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
                        >
                            Start je gratis proefles
                        </a>
                    </motion.div>
                </Container>
            </Section>

            {/* Add Section Modal */}
            {showAddModal && (
                <AddGallerySectionModal
                    onClose={() => setShowAddModal(false)}
                    onSuccess={handleAddSuccess}
                />
            )}

            {/* Confirm Delete Modal */}
            {sectionToDelete && (
                <ConfirmDeleteModal
                    title="Verwijder Galerij Sectie"
                    message={`Ben je zeker dat je "${sectionToDelete.title}" wilt verwijderen? Alle foto's in deze sectie worden ook verwijderd. Deze actie kan niet ongedaan worden gemaakt.`}
                    onConfirm={confirmDeleteSection}
                    onCancel={() => setSectionToDelete(null)}
                />
            )}

            {/* Mobile-Friendly Debug Logger */}
            <DebugLogger isAdminMode={isAdminMode} />
        </div>
    );
}
