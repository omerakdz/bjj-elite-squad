import { useState, useEffect } from "react";
import { Fighter } from "@/types";
import { useAdmin } from "@/contexts/AdminContext";

export function useFighters(category: "kids" | "adults") {
  const [kidsFighters, setKidsFighters] = useState<Fighter[]>([]);
  const [adultsFighters, setAdultsFighters] = useState<Fighter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { isAdminMode, getAuthHeaders } = useAdmin();

  // Initial data load
  useEffect(() => {
    loadFighters();
  }, []);

  // Reload when admin mode changes
  useEffect(() => {
    loadFighters();
  }, [isAdminMode]);

  // Preload all images
  useEffect(() => {
    const allFighters = [...kidsFighters, ...adultsFighters];
    allFighters.forEach((fighter) => {
      const img = new window.Image();
      img.src = fighter.image;
    });
  }, [kidsFighters, adultsFighters]);

  const loadFighters = async () => {
    setIsLoading(true);
    try {
      const [kidsResponse, adultsResponse] = await Promise.all([
        fetch("/api/fighters?category=kids"),
        fetch("/api/fighters?category=adults"),
      ]);

      const [kidsData, adultsData] = await Promise.all([
        kidsResponse.json(),
        adultsResponse.json(),
      ]);

      if (kidsData.success) {
        const sorted = [...kidsData.data].sort(
          (a: Fighter, b: Fighter) => a.id - b.id,
        );
        setKidsFighters(sorted);
      } else {
        setKidsFighters([]);
      }

      if (adultsData.success) {
        const sorted = [...adultsData.data].sort(
          (a: Fighter, b: Fighter) => a.id - b.id,
        );
        setAdultsFighters(sorted);
      } else {
        setAdultsFighters([]);
      }
    } catch (error) {
      console.error("Error loading fighters:", error);
      setKidsFighters([]);
      setAdultsFighters([]);
    } finally {
      setIsLoading(false);
    }
  };

  const saveFighter = async (
    fighterId: number,
    updatedData: Partial<Fighter>,
  ) => {
    if (!isAdminMode) {
      alert("Alleen de trainer kan vechters aanpassen.");
      return;
    }

    try {
      const response = await fetch("/api/fighters/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          fighterId,
          category,
          data: updatedData,
        }),
      });

      if (response.ok) {
        if (category === "kids") {
          setKidsFighters((prev) =>
            prev.map((f) =>
              f.id === fighterId ? { ...f, ...updatedData } : f,
            ),
          );
        } else {
          setAdultsFighters((prev) =>
            prev.map((f) =>
              f.id === fighterId ? { ...f, ...updatedData } : f,
            ),
          );
        }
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

  const deleteFighter = async (fighterId: number) => {
    try {
      const response = await fetch(
        `/api/fighters/delete?fighterId=${fighterId}&category=${category}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        },
      );

      if (response.ok) {
        await loadFighters();
      }
    } catch (error) {
      console.error("Error deleting fighter:", error);
      alert("Er ging iets mis bij het verwijderen");
    }
  };

  const reloadCategory = async (cat: "kids" | "adults") => {
    try {
      const response = await fetch(`/api/fighters?category=${cat}`);
      const data = await response.json();

      if (data.success) {
        const sorted = [...data.data].sort(
          (a: Fighter, b: Fighter) => a.id - b.id,
        );
        if (cat === "kids") {
          setKidsFighters(sorted);
        } else {
          setAdultsFighters(sorted);
        }
      }
    } catch (error) {
      console.error("Error reloading fighters:", error);
    }
  };

  const fighters = category === "kids" ? kidsFighters : adultsFighters;

  return {
    fighters,
    isLoading,
    saveFighter,
    deleteFighter,
    reloadCategory,
  };
}
